package scan

import (
	"slices"
	"testing"
	"time"
)

func TestParseDiscoveryResponse(t *testing.T) {
	xml := `<s:Envelope><s:Body><d:ProbeMatches><d:ProbeMatch><d:XAddrs>http://192.168.110.169/onvif/device_service http://192.168.110.169:8899/onvif/device_service</d:XAddrs></d:ProbeMatch></d:ProbeMatches></s:Body></s:Envelope>`
	d := ParseDiscoveryResponse(xml, "192.168.110.169")
	if d == nil || d.IP != "192.168.110.169" || !d.Onvif || d.Xaddr != "http://192.168.110.169/onvif/device_service" {
		t.Fatalf("parsed = %+v", d)
	}
	if ParseDiscoveryResponse("<xml/>", "1.2.3.4") != nil {
		t.Fatal("missing XAddrs should return nil")
	}
}

func TestLiveHostsKeepsDevicesThatRefuseTheConnection(t *testing.T) {
	// 192.0.2.1 is reserved for documentation: nothing answers there.
	live := LiveHosts([]string{"127.0.0.1", "192.0.2.1"}, 400*time.Millisecond)
	if !slices.Equal(live, []string{"127.0.0.1"}) {
		t.Fatalf("live = %v", live)
	}
}

func TestSubnetHelpers(t *testing.T) {
	hosts := SubnetHosts("192.168.110", []string{"192.168.110.7", "192.168.110.170"})
	if len(hosts) != 252 {
		t.Fatalf("hosts len = %d", len(hosts))
	}
	if slices.Contains(hosts, "192.168.110.7") || slices.Contains(hosts, "192.168.110.170") {
		t.Fatal("own ip included")
	}
	// 80+8554 is a server running go2rtc, not a camera.
	if !IsCameraHost([]int{80, 554}) || IsCameraHost([]int{80, 443}) || IsCameraHost([]int{80, 8554}) {
		t.Fatal("IsCameraHost mismatch")
	}
}
