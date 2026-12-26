// Package scan ports LAN camera discovery (WS-Discovery + TCP port scan).
package scan

import (
	"context"
	"crypto/rand"
	"fmt"
	"net"
	"net/url"
	"regexp"
	"sort"
	"strings"
	"sync"
	"time"
)

var Ports = []int{554, 80, 443, 8000, 2020, 8080, 8554, 8899}

type Device struct {
	IP      string `json:"ip"`
	Ports   []int  `json:"ports"`
	Onvif   bool   `json:"onvif"`
	Xaddr   string `json:"xaddr,omitempty"`
	Existing string `json:"existing,omitempty"`
}

type Result struct {
	Subnet  string   `json:"subnet"`
	Devices []Device `json:"devices"`
}

// IsCameraHost ignores 8554 on purpose: it is the restream port of go2rtc and of
// this app, so it marks servers, not cameras.
func IsCameraHost(ports []int) bool {
	for _, p := range ports {
		if p == 554 || p == 2020 || p == 8899 {
			return true
		}
	}
	return false
}

var privateRE = regexp.MustCompile(`^(10\.|192\.168\.|172\.(1[6-9]|2[0-9]|3[01])\.)`)

func PrivateSubnet() (base string, own []string, ok bool) {
	ifaces, err := net.Interfaces()
	if err != nil {
		return "", nil, false
	}
	for _, iface := range ifaces {
		if iface.Flags&net.FlagUp == 0 || iface.Flags&net.FlagLoopback != 0 {
			continue
		}
		addrs, err := iface.Addrs()
		if err != nil {
			continue
		}
		var list []string
		for _, a := range addrs {
			ipNet, ok := a.(*net.IPNet)
			if !ok {
				continue
			}
			ip4 := ipNet.IP.To4()
			if ip4 == nil || ip4.IsLoopback() {
				continue
			}
			list = append(list, ip4.String())
		}
		for _, ip := range list {
			if !privateRE.MatchString(ip) {
				continue
			}
			parts := strings.Split(ip, ".")
			if len(parts) != 4 {
				continue
			}
			return strings.Join(parts[:3], "."), list, true
		}
	}
	return "", nil, false
}

func SubnetHosts(base string, own []string) []string {
	ownSet := make(map[string]bool, len(own))
	for _, ip := range own {
		ownSet[ip] = true
	}
	out := make([]string, 0, 254)
	for i := 1; i <= 254; i++ {
		ip := fmt.Sprintf("%s.%d", base, i)
		if !ownSet[ip] {
			out = append(out, ip)
		}
	}
	return out
}

var xaddrsRE = regexp.MustCompile(`(?is)<(?:[\w-]+:)?XAddrs[^>]*>([\s\S]*?)</(?:[\w-]+:)?XAddrs>`)
var httpRE = regexp.MustCompile(`(?i)^https?://`)

func ParseDiscoveryResponse(xml, fromIP string) *Device {
	m := xaddrsRE.FindStringSubmatch(xml)
	if m == nil {
		return nil
	}
	urls := strings.Fields(strings.TrimSpace(m[1]))
	xaddr := ""
	for _, u := range urls {
		u = strings.ReplaceAll(u, "&amp;", "&")
		if httpRE.MatchString(u) {
			xaddr = u
			break
		}
	}
	if xaddr == "" {
		return nil
	}
	ip := fromIP
	if parsed, err := url.Parse(xaddr); err == nil && parsed.Hostname() != "" {
		ip = parsed.Hostname()
	}
	if ip == "" {
		return nil
	}
	return &Device{IP: ip, Ports: []int{}, Onvif: true, Xaddr: xaddr}
}

func randomUUID() string {
	b := make([]byte, 16)
	_, _ = rand.Read(b)
	b[6] = (b[6] & 0x0f) | 0x40
	b[8] = (b[8] & 0x3f) | 0x80
	return fmt.Sprintf("%x-%x-%x-%x-%x", b[0:4], b[4:6], b[6:8], b[8:10], b[10:16])
}

func probeMessage() string {
	id := randomUUID()
	return `<?xml version="1.0" encoding="UTF-8"?>
<e:Envelope xmlns:e="http://www.w3.org/2003/05/soap-envelope" xmlns:w="http://schemas.xmlsoap.org/ws/2004/08/addressing" xmlns:d="http://schemas.xmlsoap.org/ws/2005/04/discovery" xmlns:dn="http://www.onvif.org/ver10/network/wsdl">
<e:Header><w:MessageID>uuid:` + id + `</w:MessageID><w:To e:mustUnderstand="true">urn:schemas-xmlsoap-org:ws:2005:04:discovery</w:To><w:Action e:mustUnderstand="true">http://schemas.xmlsoap.org/ws/2005/04/discovery/Probe</w:Action></e:Header>
<e:Body><d:Probe><d:Types>dn:NetworkVideoTransmitter</d:Types></d:Probe></e:Body></e:Envelope>`
}

// WSDiscovery sends a multicast probe and collects responses until timeout.
func WSDiscovery(timeout time.Duration) []Device {
	if timeout <= 0 {
		timeout = 3 * time.Second
	}
	conn, err := net.ListenUDP("udp4", &net.UDPAddr{IP: net.IPv4zero, Port: 0})
	if err != nil {
		return nil
	}
	defer conn.Close()
	dst := &net.UDPAddr{IP: net.ParseIP("239.255.255.250"), Port: 3702}
	_, _ = conn.WriteToUDP([]byte(probeMessage()), dst)
	_ = conn.SetReadDeadline(time.Now().Add(timeout))
	byIP := map[string]Device{}
	buf := make([]byte, 8192)
	for {
		n, addr, err := conn.ReadFromUDP(buf)
		if err != nil {
			break
		}
		d := ParseDiscoveryResponse(string(buf[:n]), addr.IP.String())
		if d != nil {
			if _, exists := byIP[d.IP]; !exists {
				byIP[d.IP] = *d
			}
		}
	}
	out := make([]Device, 0, len(byIP))
	for _, d := range byIP {
		out = append(out, d)
	}
	return out
}

func TCPOpen(ip string, port int, timeout time.Duration) bool {
	if timeout <= 0 {
		timeout = 300 * time.Millisecond
	}
	conn, err := net.DialTimeout("tcp", net.JoinHostPort(ip, fmt.Sprintf("%d", port)), timeout)
	if err != nil {
		return false
	}
	_ = conn.Close()
	return true
}

func TCPScan(hosts []string, ports []int, timeout time.Duration, concurrency int) map[string][]int {
	if len(ports) == 0 {
		ports = Ports
	}
	if concurrency <= 0 {
		concurrency = 128
	}
	type task struct {
		ip   string
		port int
	}
	tasks := make(chan task)
	var mu sync.Mutex
	out := map[string][]int{}
	var wg sync.WaitGroup
	workers := concurrency
	if workers > len(hosts)*len(ports) {
		workers = len(hosts) * len(ports)
	}
	if workers < 1 {
		return out
	}
	for range workers {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for t := range tasks {
				// Wi-Fi cameras drop packets: give RTSP time for one SYN retransmit.
				wait := timeout
				if t.port == 554 {
					wait = max(wait, 1500*time.Millisecond)
				}
				if TCPOpen(t.ip, t.port, wait) {
					mu.Lock()
					out[t.ip] = append(out[t.ip], t.port)
					mu.Unlock()
				}
			}
		}()
	}
	for _, ip := range hosts {
		for _, port := range ports {
			tasks <- task{ip: ip, port: port}
		}
	}
	close(tasks)
	wg.Wait()
	for _, list := range out {
		sort.Ints(list)
	}
	return out
}

func ScanNetwork(ctx context.Context) (Result, error) {
	base, own, ok := PrivateSubnet()
	if !ok {
		return Result{Subnet: "", Devices: []Device{}}, nil
	}
	hosts := SubnetHosts(base, own)
	var discovered []Device
	var open map[string][]int
	var wg sync.WaitGroup
	wg.Add(2)
	go func() {
		defer wg.Done()
		discovered = WSDiscovery(3 * time.Second)
	}()
	go func() {
		defer wg.Done()
		open = TCPScan(hosts, Ports, 300*time.Millisecond, 256)
	}()
	done := make(chan struct{})
	go func() {
		wg.Wait()
		close(done)
	}()
	select {
	case <-done:
	case <-ctx.Done():
	}
	byIP := map[string]Device{}
	for _, d := range discovered {
		byIP[d.IP] = d
	}
	for ip, ports := range open {
		if d, exists := byIP[ip]; exists {
			d.Ports = ports
			byIP[ip] = d
		} else if IsCameraHost(ports) {
			byIP[ip] = Device{IP: ip, Ports: ports}
		}
	}
	devices := make([]Device, 0, len(byIP))
	for _, d := range byIP {
		devices = append(devices, d)
	}
	sort.Slice(devices, func(i, j int) bool {
		return compareIP(devices[i].IP, devices[j].IP) < 0
	})
	return Result{Subnet: base + ".0/24", Devices: devices}, nil
}

func compareIP(a, b string) int {
	pa := strings.Split(a, ".")
	pb := strings.Split(b, ".")
	for i := 0; i < 4 && i < len(pa) && i < len(pb); i++ {
		na := 0
		nb := 0
		fmt.Sscanf(pa[i], "%d", &na)
		fmt.Sscanf(pb[i], "%d", &nb)
		if na != nb {
			if na < nb {
				return -1
			}
			return 1
		}
	}
	return strings.Compare(a, b)
}
