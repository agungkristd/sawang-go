package audio

import "encoding/binary"

// FLACStreamInfo returns one complete STREAMINFO metadata block, including
// its four-byte native FLAC metadata header but without the stream magic.
func FLACStreamInfo(sampleRate uint32, channels int) []byte {
	if channels < 1 {
		channels = 1
	}
	b := make([]byte, 38)
	b[0] = 0x80 // last metadata block, type 0 (STREAMINFO)
	b[3] = 34
	binary.BigEndian.PutUint16(b[4:], 32768)
	binary.BigEndian.PutUint16(b[6:], 32768)
	b[14] = byte(sampleRate >> 12)
	b[15] = byte(sampleRate >> 4)
	b[16] = byte(sampleRate<<4) | byte(channels-1)<<1
	// Bits-per-sample is 16. Combined with the zero low bit in b[16], this
	// encodes value 15 (16 - 1). Total sample count is left unknown/zero.
	b[17] = 0xf0
	return b
}

func flacRateCode(rate uint32) byte {
	switch rate {
	case 8000:
		return 4
	case 16000:
		return 5
	case 22050:
		return 6
	case 24000:
		return 7
	case 32000:
		return 8
	case 44100:
		return 9
	case 48000:
		return 10
	case 96000:
		return 11
	default:
		return 0
	}
}

func crc8(data []byte) byte {
	var crc byte
	for _, b := range data {
		crc ^= b
		for i := 0; i < 8; i++ {
			if crc&0x80 != 0 {
				crc = (crc << 1) ^ 0x07
			} else {
				crc <<= 1
			}
		}
	}
	return crc
}

func crc16(data []byte) uint16 {
	var crc uint16
	for _, b := range data {
		crc ^= uint16(b) << 8
		for i := 0; i < 8; i++ {
			if crc&0x8000 != 0 {
				crc = (crc << 1) ^ 0x8005
			} else {
				crc <<= 1
			}
		}
	}
	return crc
}

// writeNumber writes FLAC's UTF-8-style sample number.
func writeNumber(dst []byte, v uint64) int {
	v &= (1 << 36) - 1
	if v < 1<<7 {
		dst[0] = byte(v)
		return 1
	}
	n := 2
	for n < 7 && v >= 1<<uint(5*n+1) {
		n++
	}
	for i := n - 1; i > 0; i-- {
		dst[i] = 0x80 | byte(v&0x3f)
		v >>= 6
	}
	dst[0] = byte(0xff<<uint(8-n)) | byte(v)
	return n
}

// FLACEncoder converts byte-coded G.711 samples to verbatim 16-bit FLAC frames.
type FLACEncoder struct {
	codec        G711Codec
	channels     int
	rateCode     byte
	sampleNumber uint64
}

// NewFLACEncoder creates an encoder for mono or stereo PCMU/PCMA at a rate
// representable in a FLAC frame header.
func NewFLACEncoder(codec G711Codec, sampleRate uint32, channels int) *FLACEncoder {
	if channels < 1 || channels > 2 || flacRateCode(sampleRate) == 0 {
		return nil
	}
	if codec != G711PCMU && codec != G711PCMA {
		return nil
	}
	return &FLACEncoder{codec: codec, channels: channels, rateCode: flacRateCode(sampleRate)}
}

// Encode converts one RTP payload into one FLAC frame. src contains one byte
// per sample, interleaved by channel for stereo.
func (e *FLACEncoder) Encode(src []byte) []byte {
	if len(src) == 0 || len(src)%e.channels != 0 {
		return nil
	}
	samples := len(src) / e.channels
	if samples > 32768 {
		return nil
	}
	buf := make([]byte, samples*e.channels*2+30)
	buf[0] = 0xff
	buf[1] = 0xf9 // sync, variable-blocksize strategy
	buf[2] = 0x70 | e.rateCode
	buf[3] = byte(e.channels-1)<<4 | 0x08 // independent channels, 16-bit samples
	n := 4 + writeNumber(buf[4:], e.sampleNumber)
	e.sampleNumber += uint64(samples)
	binary.BigEndian.PutUint16(buf[n:], uint16(samples-1))
	n += 2
	buf[n] = crc8(buf[:n])
	n++

	for ch := 0; ch < e.channels; ch++ {
		buf[n] = 0x02 // verbatim subframe, no wasted bits
		n++
		for i := ch; i < len(src); i += e.channels {
			var pcm int16
			if e.codec == G711PCMU {
				pcm = DecodePCMU(src[i])
			} else {
				pcm = DecodePCMA(src[i])
			}
			binary.BigEndian.PutUint16(buf[n:], uint16(pcm))
			n += 2
		}
	}
	crc := crc16(buf[:n])
	binary.BigEndian.PutUint16(buf[n:], crc)
	n += 2
	return buf[:n]
}
