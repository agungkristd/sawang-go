package mp4

import (
	"bytes"
	"encoding/binary"
	"testing"
)

// Minimal H264 baseline SPS (1280x720-like dimensions not important for box checks).
var sps = []byte{0x67, 0x42, 0xc0, 0x1f, 0xda, 0x01, 0x40, 0x16, 0xe8, 0x40, 0x00, 0x00, 0x03, 0x00, 0x40, 0x00, 0x00, 0x0f, 0x03, 0xc6, 0x0c, 0x80}
var pps = []byte{0x68, 0xce, 0x3c, 0x80}
var aac = AudioConfigFor(16000, 1)

func TestInitAndFragments(t *testing.T) {
	f, codec, err := NewFragmenter(sps, pps)
	if err != nil {
		t.Fatal(err)
	}
	if codec != "avc1.42C01F" {
		t.Fatalf("codec = %q", codec)
	}
	init := f.Init()
	if string(init[4:8]) != "ftyp" {
		t.Fatalf("init does not start with ftyp")
	}
	keyData := []byte{0, 0, 0, 2, 0x65, 0x88}
	pData := []byte{0, 0, 0, 2, 0x41, 0x9a}
	if out := f.Add(90000, keyData, true); out != nil {
		t.Fatal("first Add should buffer the sample")
	}
	frag := f.Add(93000, pData, false)
	if len(frag) == 0 || string(frag[4:8]) != "moof" {
		t.Fatalf("second Add should emit a moof fragment")
	}
	if f.LastDuration != 3000 || !f.LastKey || f.LastDurationSec != 0.03333333333333333 {
		t.Fatalf("last meta = dur %d sec %v key %v", f.LastDuration, f.LastDurationSec, f.LastKey)
	}
	if findBox(frag, "mdat") < 0 {
		t.Fatal("mdat missing in fragment")
	}
}

func TestInitWithAudioAndFragments(t *testing.T) {
	f, codec, err := NewMuxer(sps, pps, aac)
	if err != nil {
		t.Fatal(err)
	}
	if codec != "avc1.42C01F,mp4a.40.2" {
		t.Fatalf("codec = %q", codec)
	}
	init := f.Init()
	if findBox(init, "mp4a") < 0 || !bytes.Contains(init, []byte("esds")) || findBox(init, "mvex") < 0 {
		t.Fatal("audio track boxes missing in init")
	}
	if !bytes.Equal(aac.ASC, []byte{0x14, 0x08}) {
		t.Fatalf("ASC = %x", aac.ASC)
	}
	frame := []byte{0x21, 0x10, 0x05}
	if out := f.AddAudio(0, frame); out != nil {
		t.Fatal("first audio sample should buffer")
	}
	out := f.AddAudio(1024, frame)
	if len(out) == 0 || string(out[4:8]) != "moof" {
		t.Fatal("second audio sample should emit fragment")
	}
	if f.LastDurationSec <= 0 || f.LastKey {
		t.Fatalf("audio fragment meta sec=%v key=%v", f.LastDurationSec, f.LastKey)
	}
}

func TestProgressiveHeader(t *testing.T) {
	metas := []SampleMeta{
		{Duration: 3000, Size: 6, Key: true},
		{Duration: 3000, Size: 6, Key: false},
		{Duration: 3000, Size: 6, Key: false},
	}
	header, err := ProgressiveHeader(sps, pps, metas)
	if err != nil {
		t.Fatal(err)
	}
	if string(header[4:8]) != "ftyp" {
		t.Fatal("header must start with ftyp")
	}
	if findBox(header, "moov") < 0 || findBox(header, "stsz") < 0 || findBox(header, "stco") < 0 {
		t.Fatal("moov boxes missing")
	}
	if findBox(header, "mvex") >= 0 {
		t.Fatal("progressive moov must not contain mvex")
	}
}

func TestProgressiveHeaderWithAudio(t *testing.T) {
	vs := []SampleMeta{{Duration: 3000, Size: 6, Key: true}, {Duration: 3000, Size: 6, Key: false}}
	as := []SampleMeta{{Duration: 1024, Size: 4, Key: true}, {Duration: 1024, Size: 4, Key: true}}
	header, err := ProgressiveHeaderWithAudio(sps, pps, aac, vs, as)
	if err != nil {
		t.Fatal(err)
	}
	if findBox(header, "mp4a") < 0 || !bytes.Contains(header, []byte("esds")) {
		t.Fatal("audio boxes missing")
	}
	if findBox(header, "mvex") >= 0 {
		t.Fatal("progressive moov must not contain mvex")
	}
}

func TestInitWithFLACAudio(t *testing.T) {
	flac := &AudioConfig{
		Codec:      AudioCodecFLAC,
		SampleRate: 8000,
		Channels:   1,
		Config:     append([]byte{0x80, 0, 0, 34}, make([]byte, 34)...),
	}
	f, codec, err := NewMuxer(sps, pps, flac)
	if err != nil {
		t.Fatal(err)
	}
	if codec != "avc1.42C01F,flac" {
		t.Fatalf("codec = %q", codec)
	}
	init := f.Init()
	if findBox(init, "fLaC") < 0 || !bytes.Contains(init, []byte("dfLa")) {
		t.Fatal("FLAC sample entry boxes missing in init")
	}
	if findBox(init, "mp4a") >= 0 || bytes.Contains(init, []byte("esds")) {
		t.Fatal("AAC sample entry leaked into FLAC init")
	}
}

func TestProgressiveHeaderWithFLACAudio(t *testing.T) {
	flac := &AudioConfig{
		Codec:      AudioCodecFLAC,
		SampleRate: 8000,
		Channels:   1,
		Config:     append([]byte{0x80, 0, 0, 34}, make([]byte, 34)...),
	}
	vs := []SampleMeta{{Duration: 3000, Size: 6, Key: true}}
	as := []SampleMeta{{Duration: 160, Size: 20, Key: true}}
	header, err := ProgressiveHeaderWithAudio(sps, pps, flac, vs, as)
	if err != nil {
		t.Fatal(err)
	}
	if findBox(header, "fLaC") < 0 || !bytes.Contains(header, []byte("dfLa")) {
		t.Fatal("FLAC boxes missing in progressive header")
	}
	if findBox(header, "mp4a") >= 0 {
		t.Fatal("AAC sample entry leaked into FLAC progressive header")
	}
}

func findBox(b []byte, typ string) int {
	for i := 0; i+8 <= len(b); {
		size := int(binary.BigEndian.Uint32(b[i:]))
		if size < 8 || i+size > len(b) {
			return -1
		}
		name := string(b[i+4 : i+8])
		if name == typ {
			return i
		}
		switch name {
		case "moov", "trak", "mdia", "minf", "stbl":
			if findBox(b[i+8:i+size], typ) >= 0 {
				return i
			}
		case "stsd":
			if size > 16 && findBox(b[i+16:i+size], typ) >= 0 {
				return i
			}
		}
		i += size
	}
	return -1
}
