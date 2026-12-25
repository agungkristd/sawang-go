package onvif

import "testing"

func TestParseProfilesAndPick(t *testing.T) {
	xml := `<trt:GetProfilesResponse xmlns:trt="x" xmlns:tt="y">
<trt:Profiles token="Profile_1" fixed="true">
  <tt:Name>sub</tt:Name><tt:VideoEncoderConfiguration><tt:Encoding>H264</tt:Encoding><tt:Resolution><tt:Width>640</tt:Width><tt:Height>360</tt:Height></tt:Resolution></tt:VideoEncoderConfiguration>
</trt:Profiles>
<trt:Profiles token="Profile_2" fixed="true">
  <tt:Name>main</tt:Name><tt:VideoEncoderConfiguration><tt:Encoding>H265</tt:Encoding><tt:Resolution><tt:Width>1920</tt:Width><tt:Height>1080</tt:Height></tt:Resolution></tt:VideoEncoderConfiguration>
</trt:Profiles>
<trt:Profiles token="Profile_3" fixed="true">
  <tt:Name>main-h264</tt:Name><tt:VideoEncoderConfiguration><tt:Encoding>H264</tt:Encoding><tt:Resolution><tt:Width>1920</tt:Width><tt:Height>1080</tt:Height></tt:Resolution></tt:VideoEncoderConfiguration>
</trt:Profiles>
</trt:GetProfilesResponse>`
	profiles := ParseProfiles(xml)
	if len(profiles) != 3 || profiles[2].Token != "Profile_3" {
		t.Fatalf("profiles = %+v", profiles)
	}
	best := PickProfile(profiles)
	if best == nil || best.Token != "Profile_3" || best.Width != 1920 || best.Height != 1080 {
		t.Fatalf("best = %+v", best)
	}
}

func TestParseDeviceInfoUrlsAndDigest(t *testing.T) {
	infoXML := `<tds:GetDeviceInformationResponse><tds:Manufacturer>EZVIZ &amp; Co</tds:Manufacturer><tds:Model>CS-H8c</tds:Model></tds:GetDeviceInformationResponse>`
	brand, model := ParseDeviceInfo(infoXML)
	if brand != "EZVIZ & Co" || model != "CS-H8c" {
		t.Fatalf("device info = %q %q", brand, model)
	}
	caps := `<s:Envelope><s:Body><tds:GetCapabilitiesResponse><tds:Capabilities><tt:Media><tt:XAddr>http://192.168.110.169/onvif/media_service</tt:XAddr></tt:Media><tt:PTZ><tt:XAddr>http://192.168.110.169/onvif/PTZ</tt:XAddr></tt:PTZ></tds:Capabilities></tds:GetCapabilitiesResponse></s:Body></s:Envelope>`
	if got := ParseMediaURL(caps); got != "http://192.168.110.169/onvif/media_service" {
		t.Fatalf("media url = %q", got)
	}
	if got := ParsePtzURL(caps); got != "http://192.168.110.169/onvif/PTZ" {
		t.Fatalf("ptz url = %q", got)
	}
	if got := ParseURI(`<trt:GetStreamUriResponse><trt:MediaUri><tt:Uri>rtsp://192.168.110.169/Streaming/Channels/101?x=1&amp;y=2</tt:Uri></trt:MediaUri></trt:GetStreamUriResponse>`); got != "rtsp://192.168.110.169/Streaming/Channels/101?x=1&y=2" {
		t.Fatalf("uri = %q", got)
	}
	challenge := `Digest realm="IP Camera", nonce="abc123", qop="auth", opaque="op"`
	h := DigestAuthHeader(challenge, "POST", "/onvif/PTZ", Creds{User: "admin", Pass: "pass"}, "cnonce1", "00000001")
	if h == "" {
		t.Fatal("empty digest header")
	}
	for _, part := range []string{`username="admin"`, `realm="IP Camera"`, `nonce="abc123"`, `uri="/onvif/PTZ"`, "qop=auth", `opaque="op"`} {
		if !contains(h, part) {
			t.Fatalf("digest header missing %q: %s", part, h)
		}
	}
}

func contains(s, sub string) bool {
	for i := 0; i+len(sub) <= len(s); i++ {
		if s[i:i+len(sub)] == sub {
			return true
		}
	}
	return false
}
