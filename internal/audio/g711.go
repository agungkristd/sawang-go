// Package audio contains small audio codec helpers used by the RTSP pipeline.
package audio

// G711Codec identifies the companding law used by one byte-coded sample.
type G711Codec int

const (
	G711PCMU G711Codec = iota
	G711PCMA
)

// DecodePCMU converts one G.711 mu-law byte to signed 16-bit linear PCM.
func DecodePCMU(v byte) int16 {
	v = ^v
	t := int16((int(v&0x0f) << 3) + 132)
	t <<= (v & 0x70) >> 4
	if v&0x80 != 0 {
		return 132 - t
	}
	return t - 132
}

// DecodePCMA converts one G.711 A-law byte to signed 16-bit linear PCM.
func DecodePCMA(v byte) int16 {
	v ^= 0x55
	t := int16(v&0x0f) << 4
	seg := (v & 0x70) >> 4
	switch seg {
	case 0:
		t += 8
	case 1:
		t += 0x108
	default:
		t += 0x108
		t <<= seg - 1
	}
	if v&0x80 != 0 {
		return t
	}
	return -t
}
