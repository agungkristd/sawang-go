package audio

import (
	"bytes"
	"encoding/binary"
	"testing"
)

func TestG711DecodeMatchesReferenceVectors(t *testing.T) {
	input := []byte{0x00, 0x01, 0x55, 0x7f, 0x80, 0xaa, 0xd5, 0xff}
	wantU := []int16{-32124, -31100, -716, 0, 32124, 5372, 716, 0}
	wantA := []int16{-5504, -5248, -8, -848, 5504, 32256, 8, 848}
	for i, v := range input {
		if got := DecodePCMU(v); got != wantU[i] {
			t.Fatalf("DecodePCMU(%02x) = %d, want %d", v, got, wantU[i])
		}
		if got := DecodePCMA(v); got != wantA[i] {
			t.Fatalf("DecodePCMA(%02x) = %d, want %d", v, got, wantA[i])
		}
	}
}

func TestFLACStreamInfo(t *testing.T) {
	h := FLACStreamInfo(8000, 1)
	if len(h) != 38 {
		t.Fatalf("streaminfo len = %d, want 38", len(h))
	}
	if h[0]&0x80 == 0 || h[0]&0x7f != 0 {
		t.Fatalf("streaminfo header byte = %02x, want last metadata block type 0", h[0])
	}
	if h[1] != 0 || h[2] != 0 || h[3] != 34 {
		t.Fatalf("streaminfo length header = %x, want 000022", h[1:4])
	}
	if binary.BigEndian.Uint16(h[4:6]) != 32768 || binary.BigEndian.Uint16(h[6:8]) != 32768 {
		t.Fatalf("block sizes = %x %x", h[4:6], h[6:8])
	}
	rate := (uint32(h[14])<<12 | uint32(h[15])<<4 | uint32(h[16])>>4)
	if rate != 8000 {
		t.Fatalf("sample rate = %d, want 8000", rate)
	}
}

func TestEncodeFLACPCMSilenceFrame(t *testing.T) {
	enc := NewFLACEncoder(G711PCMU, 8000, 1)
	if enc == nil {
		t.Fatal("encoder is nil")
	}
	payload := bytes.Repeat([]byte{0xff}, 160) // PCMU digital silence
	frame := enc.Encode(payload)
	if len(frame) != 331 {
		t.Fatalf("frame len = %d, want 331", len(frame))
	}
	wantPrefix := []byte{0xff, 0xf9, 0x74, 0x08, 0x00, 0x00, 0x9f, 0x68, 0x02}
	if !bytes.Equal(frame[:len(wantPrefix)], wantPrefix) {
		t.Fatalf("frame prefix = %x, want %x", frame[:len(wantPrefix)], wantPrefix)
	}
	if !bytes.Equal(frame[9:329], make([]byte, 320)) {
		t.Fatal("silent PCMU input did not encode as silent verbatim PCM")
	}
	if got := binary.BigEndian.Uint16(frame[len(frame)-2:]); got != 0xfbc6 {
		t.Fatalf("crc16 = %04x, want fbc6", got)
	}
}

func TestEncodeFLACRejectsInvalidInput(t *testing.T) {
	if NewFLACEncoder(G711PCMU, 11025, 1) != nil {
		t.Fatal("unsupported sample rate accepted")
	}
	if NewFLACEncoder(G711PCMU, 8000, 3) != nil {
		t.Fatal("unsupported channel count accepted")
	}
	enc := NewFLACEncoder(G711PCMA, 8000, 1)
	if enc == nil {
		t.Fatal("PCMA encoder is nil")
	}
	if got := enc.Encode(nil); got != nil {
		t.Fatalf("empty input encoded as %d bytes", len(got))
	}
}
