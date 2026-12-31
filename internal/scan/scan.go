// Package scan ports LAN camera discovery (WS-Discovery + TCP port scan).
package scan

import (
	"crypto/rand"
	"errors"
	"fmt"
	"net"
	"net/url"
	"regexp"
	"slices"
	"sort"
	"strconv"
	"strings"
	"sync"
	"syscall"
	"time"

	"sawang/internal/v380"
)

var Ports = []int{554, 80, 443, 8000, 2020, 8080, 8899, v380.Port}

type Device struct {
	IP      string `json:"ip"`
	Ports   []int  `json:"ports"`
	Onvif   bool   `json:"onvif"`
	Xaddr   string `json:"xaddr,omitempty"`
	V380    uint32 `json:"v380,omitempty"` // camera ID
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

// One probe can be lost on Wi-Fi, so repeat it until a camera answers. Once
// answers arrive, a short quiet period is enough: waiting the full timeout for
// every scan only makes the user wait.
const (
	discoveryRetry = 500 * time.Millisecond
	discoveryQuiet = 400 * time.Millisecond
)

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
	msg := []byte(probeMessage())
	write := func() { _, _ = conn.WriteToUDP(msg, dst) }
	write()
	now := time.Now()
	end := now.Add(timeout)
	next := now.Add(discoveryRetry)
	var last time.Time
	byIP := map[string]Device{}
	buf := make([]byte, 8192)
	for {
		now = time.Now()
		if !now.Before(end) {
			break
		}
		deadline := end
		if !last.IsZero() {
			if q := last.Add(discoveryQuiet); q.Before(deadline) {
				deadline = q
			}
		}
		if next.Before(deadline) {
			deadline = next
		}
		if !deadline.After(now) {
			if !last.IsZero() && !now.Before(last.Add(discoveryQuiet)) {
				break
			}
			if !now.Before(next) {
				write()
				next = now.Add(discoveryRetry)
				continue
			}
			break
		}
		_ = conn.SetReadDeadline(deadline)
		n, addr, err := conn.ReadFromUDP(buf)
		if err != nil {
			continue
		}
		d := ParseDiscoveryResponse(string(buf[:n]), addr.IP.String())
		if d != nil {
			if _, exists := byIP[d.IP]; !exists {
				byIP[d.IP] = *d
			}
			last = time.Now()
		}
	}
	out := make([]Device, 0, len(byIP))
	for _, d := range byIP {
		out = append(out, d)
	}
	return out
}

func TCPOpen(ip string, port int, timeout time.Duration) bool {
	conn, err := net.DialTimeout("tcp", net.JoinHostPort(ip, strconv.Itoa(port)), timeout)
	if err != nil {
		return false
	}
	_ = conn.Close()
	return true
}

// Slow Wi-Fi needs time to find a device and to repeat a lost packet. One TCP
// retransmit lands after a second, so this covers it without waiting long.
const scanWait = 1200 * time.Millisecond

// inPool runs fn for every index below n, with at most size at the same time.
func inPool(n, size int, fn func(i int)) {
	var wg sync.WaitGroup
	slots := make(chan struct{}, size)
	for i := range n {
		slots <- struct{}{}
		wg.Go(func() {
			fn(i)
			<-slots
		})
	}
	wg.Wait()
}

// LiveHosts returns the addresses that answer, also when they refuse the connection.
func LiveHosts(hosts []string, wait time.Duration) []string {
	var mu sync.Mutex
	var live []string
	inPool(len(hosts), 256, func(i int) {
		conn, err := net.DialTimeout("tcp", net.JoinHostPort(hosts[i], "554"), wait)
		if err == nil {
			_ = conn.Close()
		} else if !errors.Is(err, syscall.ECONNREFUSED) {
			return
		}
		mu.Lock()
		live = append(live, hosts[i])
		mu.Unlock()
	})
	return live
}

func openPorts(hosts []string) map[string][]int {
	var mu sync.Mutex
	out := make(map[string][]int, len(hosts))
	// Only live hosts reach this point, so probing all their ports at once is a
	// few dozen connections, not thousands.
	inPool(len(hosts)*len(Ports), 256, func(i int) {
		ip, port := hosts[i/len(Ports)], Ports[i%len(Ports)]
		if TCPOpen(ip, port, scanWait) {
			mu.Lock()
			out[ip] = append(out[ip], port)
			mu.Unlock()
		}
	})
	for _, list := range out {
		sort.Ints(list)
	}
	return out
}

func ScanNetwork() Result {
	base, own, ok := PrivateSubnet()
	if !ok {
		return Result{Subnet: "", Devices: []Device{}}
	}
	// Only live devices get the full port check: thousands of connections at once
	// choke slow Wi-Fi, and then no device answers in time.
	var discovered []Device
	var hosts []string
	var wg sync.WaitGroup
	wg.Go(func() { discovered = WSDiscovery(3 * time.Second) })
	wg.Go(func() { hosts = LiveHosts(SubnetHosts(base, own), scanWait) })
	wg.Wait()
	byIP := map[string]Device{}
	for _, d := range discovered {
		byIP[d.IP] = d
		if !slices.Contains(hosts, d.IP) {
			hosts = append(hosts, d.IP)
		}
	}
	// The V380 probe runs next to the port scan, not after it. It asks every live
	// host: waiting for the port scan first would add seconds for no reason, and
	// devices that are not V380 cameras just never answer. Only a host with the
	// V380 port open is accepted at the end: other programs use this port too.
	var ids map[string]uint32
	wg.Go(func() { ids = v380.FindIDs(hosts, 2*time.Second) })
	open := openPorts(hosts)
	wg.Wait()
	for ip, ports := range open {
		if d, exists := byIP[ip]; exists {
			d.Ports = ports
			byIP[ip] = d
		} else if IsCameraHost(ports) {
			byIP[ip] = Device{IP: ip, Ports: ports}
		}
	}
	// A V380 camera with RTSP or ONVIF works like any other camera.
	for ip, id := range ids {
		if _, exists := byIP[ip]; !exists && slices.Contains(open[ip], v380.Port) {
			byIP[ip] = Device{IP: ip, Ports: open[ip], V380: id}
		}
	}
	devices := make([]Device, 0, len(byIP))
	for _, d := range byIP {
		devices = append(devices, d)
	}
	sort.Slice(devices, func(i, j int) bool {
		return compareIP(devices[i].IP, devices[j].IP) < 0
	})
	return Result{Subnet: base + ".0/24", Devices: devices}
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
