// Package mp4 builds fragmented and progressive MP4 containers for H264 video (+ optional AAC audio).
package mp4

import (
	"encoding/binary"
	"errors"
	"fmt"
)

const VideoTimescale = 90000

const (
	AudioCodecAAC  = "aac"
	AudioCodecFLAC = "flac"
)

type AudioConfig struct {
	Codec      string
	SampleRate int
	Channels   int
	ASC        []byte
	// Config carries codec-specific initialization data. For FLAC it is the
	// complete STREAMINFO metadata block (without the native stream magic).
	Config []byte
}

func AudioConfigFor(sampleRate, channels int) *AudioConfig {
	if sampleRate <= 0 {
		sampleRate = 16000
	}
	if channels <= 0 {
		channels = 1
	}
	rates := []int{96000, 88200, 64000, 48000, 44100, 32000, 24000, 22050, 16000, 12000, 11025, 8000, 7350}
	idx := 8
	for i, r := range rates {
		if r == sampleRate {
			idx = i
			break
		}
	}
	// AAC-LC (2), freq index, channel config, 3 padding bits.
	bits := uint16(2)<<11 | uint16(idx)<<7 | uint16(channels)<<3
	return &AudioConfig{Codec: AudioCodecAAC, SampleRate: sampleRate, Channels: channels, ASC: []byte{byte(bits >> 8), byte(bits)}}
}

type spsInfo struct {
	profile, compat, level byte
	width, height          int
}

func stripEPB(nal []byte) []byte {
	out := make([]byte, 0, len(nal))
	for i := range nal {
		if i >= 2 && nal[i] == 3 && nal[i-1] == 0 && nal[i-2] == 0 {
			continue
		}
		out = append(out, nal[i])
	}
	return out
}

type bitReader struct {
	b   []byte
	pos int
}

func (r *bitReader) bit() int {
	if r.pos>>3 >= len(r.b) {
		return 0
	}
	v := (int(r.b[r.pos>>3]) >> (7 - (r.pos & 7))) & 1
	r.pos++
	return v
}

func (r *bitReader) bits(n int) int {
	v := 0
	for i := 0; i < n; i++ {
		v = (v << 1) | r.bit()
	}
	return v
}

func (r *bitReader) ue() int {
	zeros := 0
	for r.bit() == 0 && zeros < 32 {
		zeros++
	}
	v := 0
	for i := 0; i < zeros; i++ {
		v = (v << 1) | r.bit()
	}
	return (1 << zeros) - 1 + v
}

func (r *bitReader) se() int {
	v := r.ue()
	if v%2 == 1 {
		return (v + 1) / 2
	}
	return -(v / 2)
}

func parseSPS(sps []byte) (spsInfo, error) {
	info := spsInfo{profile: 100, compat: 0, level: 31}
	if len(sps) < 4 {
		return info, errors.New("SPS terlalu pendek")
	}
	info.profile, info.compat, info.level = sps[1], sps[2], sps[3]
	rbsp := stripEPB(sps)
	r := &bitReader{b: rbsp[1:]}
	profileIdc := r.bits(8)
	r.bits(8)
	r.bits(8)
	r.ue()
	chroma := 1
	switch profileIdc {
	case 100, 110, 122, 244, 44, 83, 86, 118, 128, 138, 139, 134, 135:
		chroma = r.ue()
		if chroma == 3 {
			r.bit()
		}
		r.ue()
		r.ue()
		r.bit()
		if r.bit() == 1 {
			n := 8
			if chroma == 3 {
				n = 12
			}
			for i := 0; i < n; i++ {
				if r.bit() == 0 {
					continue
				}
				last, next := 8, 8
				size := 16
				if i >= 6 {
					size = 64
				}
				for j := 0; j < size; j++ {
					if next != 0 {
						next = (last + r.se() + 256) % 256
					}
					if next != 0 {
						last = next
					}
				}
			}
		}
	}
	r.ue()
	poc := r.ue()
	if poc == 0 {
		r.ue()
	} else if poc == 1 {
		r.bit()
		r.se()
		r.se()
		n := r.ue()
		for i := 0; i < n; i++ {
			r.se()
		}
	}
	r.ue()
	r.bit()
	widthMbs := r.ue() + 1
	heightUnits := r.ue() + 1
	frameMbsOnly := r.bit()
	if frameMbsOnly == 0 {
		r.bit()
	}
	r.bit()
	cropL, cropR, cropT, cropB := 0, 0, 0, 0
	if r.bit() == 1 {
		cropL, cropR, cropT, cropB = r.ue(), r.ue(), r.ue(), r.ue()
	}
	subW := 1
	if chroma == 1 || chroma == 2 {
		subW = 2
	}
	subH := 1
	if chroma == 1 {
		subH = 2
	}
	width := widthMbs*16 - (cropL+cropR)*subW
	height := (2-frameMbsOnly)*heightUnits*16 - (cropT+cropB)*subH*(2-frameMbsOnly)
	if width <= 0 || height <= 0 {
		return info, errors.New("dimensi SPS tidak valid")
	}
	info.width, info.height = width, height
	return info, nil
}

func u32(v uint32) []byte {
	b := make([]byte, 4)
	binary.BigEndian.PutUint32(b, v)
	return b
}

func u16(v uint16) []byte {
	b := make([]byte, 2)
	binary.BigEndian.PutUint16(b, v)
	return b
}

func box(typ string, parts ...[]byte) []byte {
	size := 8
	for _, p := range parts {
		size += len(p)
	}
	out := make([]byte, 0, size)
	out = append(out, u32(uint32(size))...)
	out = append(out, typ...)
	for _, p := range parts {
		out = append(out, p...)
	}
	return out
}

func fullBox(typ string, version byte, flags uint32, parts ...[]byte) []byte {
	head := []byte{version, byte(flags >> 16), byte(flags >> 8), byte(flags)}
	all := append([][]byte{head}, parts...)
	return box(typ, all...)
}

func zeros(n int) []byte { return make([]byte, n) }

func cat(parts ...[]byte) []byte {
	var out []byte
	for _, p := range parts {
		out = append(out, p...)
	}
	return out
}

var identityMatrix = []byte{
	0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
	0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0,
	0, 0, 0, 0, 0, 0, 0, 0, 0x40, 0, 0, 0,
}

func ftyp() []byte {
	payload := append([]byte("isom"), u32(512)...)
	payload = append(payload, []byte("isomiso6avc1mp41")...)
	return box("ftyp", payload)
}

func avcC(sps, pps []byte) []byte {
	if len(sps) < 4 || len(pps) < 1 {
		return nil
	}
	p := []byte{1, sps[1], sps[2], sps[3], 0xff, 0xe1}
	p = append(p, u16(uint16(len(sps)))...)
	p = append(p, sps...)
	p = append(p, 1)
	p = append(p, u16(uint16(len(pps)))...)
	p = append(p, pps...)
	return box("avcC", p)
}

func visualSampleEntry(width, height int, avcCBox []byte) []byte {
	pay := cat(
		zeros(6), u16(1), zeros(16),
		u16(uint16(width)), u16(uint16(height)),
		u32(0x00480000), u32(0x00480000), u32(0), u16(1),
		zeros(32), u16(0x0018), u16(0xffff), avcCBox,
	)
	return box("avc1", pay)
}

func descLen(n int) []byte {
	// MPEG-4 descriptor length uses 7 bits per byte with continuation bit.
	if n < 128 {
		return []byte{byte(n)}
	}
	return []byte{byte(0x80 | ((n >> 7) & 0x7f)), byte(n & 0x7f)}
}

func esds(asc []byte) []byte {
	specific := boxNew(0x05, descLen(len(asc)), asc)
	decConfigBody := cat(
		[]byte{0x40, 0x15, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0},
		specific,
	)
	decConfig := boxNew(0x04, descLen(len(decConfigBody)), decConfigBody)
	sl := boxNew(0x06, descLen(1), []byte{0x02})
	esBody := cat(u16(1), []byte{0x00}, decConfig, sl)
	es := boxNew(0x03, descLen(len(esBody)), esBody)
	return fullBox("esds", 0, 0, es)
}

func boxNew(tag byte, size []byte, body []byte) []byte {
	out := make([]byte, 0, 1+len(size)+len(body))
	out = append(out, tag)
	out = append(out, size...)
	out = append(out, body...)
	return out
}

func audioSampleEntry(audio *AudioConfig) []byte {
	sr := audio.SampleRate
	if sr <= 0 {
		sr = 16000
	}
	ch := audio.Channels
	if ch <= 0 {
		ch = 1
	}
	base := cat(
		zeros(6), u16(1), zeros(8),
		u16(uint16(ch)), u16(16), u16(0), u16(0),
		u32(uint32(sr)<<16),
	)
	if audio.Codec == AudioCodecFLAC {
		return box("fLaC", cat(base, fullBox("dfLa", 0, 0, audio.Config)))
	}
	return box("mp4a", cat(base, esds(audio.ASC)))
}

func buildVideoTrak(sps, pps []byte, stblChildren [][]byte, trackDur uint32) []byte {
	info, _ := parseSPS(sps)
	w, h := info.width, info.height
	if w <= 0 {
		w, h = 1280, 720
	}
	tkhdPay := cat(
		u32(0), u32(0), u32(1), u32(0), u32(trackDur),
		zeros(8), u16(0), u16(0), u16(0), u16(0),
		identityMatrix, u32(uint32(w)<<16), u32(uint32(h)<<16),
	)
	tkhd := fullBox("tkhd", 0, 3, tkhdPay)
	mdhd := fullBox("mdhd", 0, 0, u32(0), u32(0), u32(VideoTimescale), u32(trackDur), u16(0x55c4), u16(0))
	hdlr := fullBox("hdlr", 0, 0, u32(0), []byte("vide"), zeros(12), []byte("VideoHandler\x00"))
	vmhd := fullBox("vmhd", 0, 1, u16(0), u16(0), u16(0), u16(0))
	dref := fullBox("dref", 0, 0, u32(1), fullBox("url ", 0, 1))
	dinf := box("dinf", dref)
	stsd := fullBox("stsd", 0, 0, u32(1), visualSampleEntry(w, h, avcC(sps, pps)))
	stbl := box("stbl", append([][]byte{stsd}, stblChildren...)...)
	minf := box("minf", vmhd, dinf, stbl)
	mdia := box("mdia", mdhd, hdlr, minf)
	return box("trak", tkhd, mdia)
}

func buildAudioTrak(audio *AudioConfig, stblChildren [][]byte, trackDur uint32) []byte {
	sr := uint32(audio.SampleRate)
	if sr == 0 {
		sr = 16000
	}
	tkhdPay := cat(
		u32(0), u32(0), u32(2), u32(0), u32(trackDur),
		zeros(8), u16(0), u16(1), u16(0x0100), u16(0),
		identityMatrix, u32(0), u32(0),
	)
	tkhd := fullBox("tkhd", 0, 3, tkhdPay)
	mdhd := fullBox("mdhd", 0, 0, u32(0), u32(0), u32(sr), u32(trackDur), u16(0x55c4), u16(0))
	hdlr := fullBox("hdlr", 0, 0, u32(0), []byte("soun"), zeros(12), []byte("SoundHandler\x00"))
	smhd := fullBox("smhd", 0, 0, u16(0), u16(0))
	dref := fullBox("dref", 0, 0, u32(1), fullBox("url ", 0, 1))
	dinf := box("dinf", dref)
	stsd := fullBox("stsd", 0, 0, u32(1), audioSampleEntry(audio))
	stbl := box("stbl", append([][]byte{stsd}, stblChildren...)...)
	minf := box("minf", smhd, dinf, stbl)
	mdia := box("mdia", mdhd, hdlr, minf)
	return box("trak", tkhd, mdia)
}

func buildMoov(sps, pps []byte, videoStbl [][]byte, audio *AudioConfig, audioStbl [][]byte, mvex bool, movieDur, videoDur, audioDur uint32) []byte {
	mvhdPay := cat(
		u32(0), u32(0), u32(1000), u32(movieDur),
		u32(0x00010000), u16(0x0100), zeros(2), zeros(8),
		identityMatrix, zeros(24), u32(3),
	)
	mvhd := fullBox("mvhd", 0, 0, mvhdPay)
	parts := [][]byte{mvhd, buildVideoTrak(sps, pps, videoStbl, videoDur)}
	if audio != nil {
		parts = append(parts, buildAudioTrak(audio, audioStbl, audioDur))
	}
	if mvex {
		parts = append(parts, box("mvex",
			fullBox("trex", 0, 0, u32(1), u32(1), u32(0), u32(0), u32(0)),
			fullBox("trex", 0, 0, u32(2), u32(1), u32(0), u32(0), u32(0)),
		))
	}
	return box("moov", parts...)
}

func emptyStbl() [][]byte {
	return [][]byte{
		fullBox("stts", 0, 0, u32(0)),
		fullBox("stsc", 0, 0, u32(0)),
		fullBox("stsz", 0, 0, u32(0), u32(0)),
		fullBox("stco", 0, 0, u32(0)),
	}
}

// Init builds ftyp+moov for fragmented MP4 (video only) and returns the codec string.
func Init(sps, pps []byte) ([]byte, string, error) {
	return InitWithAudio(sps, pps, nil)
}

// InitWithAudio adds an AAC audio track and includes mp4a.40.2 in the codec string.
func InitWithAudio(sps, pps []byte, audio *AudioConfig) ([]byte, string, error) {
	info, err := parseSPS(sps)
	if err != nil {
		return nil, "", err
	}
	var aStbl [][]byte
	if audio != nil {
		aStbl = emptyStbl()
	}
	moov := buildMoov(sps, pps, emptyStbl(), audio, aStbl, true, 0, 0, 0)
	codec := fmt.Sprintf("avc1.%02X%02X%02X", info.profile, info.compat, info.level)
	if audio != nil {
		if audio.Codec == AudioCodecFLAC {
			codec += ",flac"
		} else {
			codec += ",mp4a.40.2"
		}
	}
	return append(ftyp(), moov...), codec, nil
}

func buildFragment(trackID uint32, base uint64, seq uint32, dur uint32, data []byte, key bool) []byte {
	mfhd := fullBox("mfhd", 0, 0, u32(seq))
	tfhd := fullBox("tfhd", 0, 0x020000, u32(trackID))
	tfdtPayload := make([]byte, 8)
	binary.BigEndian.PutUint64(tfdtPayload, base)
	tfdt := fullBox("tfdt", 1, 0, tfdtPayload)
	flags := uint32(0x01010000)
	if key {
		flags = 0x02000000
	}
	makeTrun := func(offset int32) []byte {
		body := []byte{0, 0, 0x07, 0x01}
		body = append(body, u32(1)...)
		body = append(body, u32(uint32(offset))...)
		body = append(body, u32(dur)...)
		body = append(body, u32(uint32(len(data)))...)
		body = append(body, u32(flags)...)
		return box("trun", body)
	}
	moof0 := box("moof", mfhd, box("traf", tfhd, tfdt, makeTrun(0)))
	offset := int32(len(moof0) + 8)
	moof := box("moof", mfhd, box("traf", tfhd, tfdt, makeTrun(offset)))
	mdat := make([]byte, 0, 8+len(data))
	mdat = append(mdat, u32(uint32(8+len(data)))...)
	mdat = append(mdat, "mdat"...)
	mdat = append(mdat, data...)
	return append(moof, mdat...)
}

type pending struct {
	pts  uint32
	data []byte
	key  bool
}

// Fragmenter emits one fMP4 fragment per sample for video and optional audio.
type Fragmenter struct {
	init      []byte
	seq       uint32
	baseVideo uint64
	baseAudio uint64
	video     *pending
	audio     *pending
	audioRate uint32

	LastDuration    uint32 // last video duration in 90 kHz ticks
	LastDurationSec float64
	LastKey         bool
}

func NewFragmenter(sps, pps []byte) (*Fragmenter, string, error) {
	return NewMuxer(sps, pps, nil)
}

func NewMuxer(sps, pps []byte, audio *AudioConfig) (*Fragmenter, string, error) {
	init, codec, err := InitWithAudio(sps, pps, audio)
	if err != nil {
		return nil, "", err
	}
	f := &Fragmenter{init: init, seq: 1}
	if audio != nil {
		f.audioRate = uint32(audio.SampleRate)
		if f.audioRate == 0 {
			f.audioRate = 16000
		}
	}
	return f, codec, nil
}

func (f *Fragmenter) Init() []byte { return f.init }

func (f *Fragmenter) emitNext(seq uint32) uint32 {
	f.seq++
	if f.seq == 0 {
		f.seq = 1
	}
	return seq + 1
}

// Add emits a video sample fragment (previous pending sample gets its duration now).
func (f *Fragmenter) Add(pts uint32, data []byte, key bool) []byte {
	var out []byte
	if f.video != nil {
		dur := int64(pts) - int64(f.video.pts)
		if dur <= 0 || dur > VideoTimescale*2 {
			dur = 3000
		}
		out = buildFragment(1, f.baseVideo, f.seq, uint32(dur), f.video.data, f.video.key)
		f.LastDuration = uint32(dur)
		f.LastDurationSec = float64(dur) / float64(VideoTimescale)
		f.LastKey = f.video.key
		f.seq = f.emitNext(f.seq)
		f.baseVideo += uint64(dur)
	}
	f.video = &pending{pts: pts, data: data, key: key}
	return out
}

// AddAudio emits an audio AAC frame fragment with duration from the next frame's timestamp.
func (f *Fragmenter) AddAudio(pts uint32, data []byte) []byte {
	if f.audioRate == 0 {
		return nil
	}
	var out []byte
	if f.audio != nil {
		dur := int64(pts) - int64(f.audio.pts)
		if dur <= 0 || dur > int64(f.audioRate)*2 {
			dur = 1024
		}
		out = buildFragment(2, f.baseAudio, f.seq, uint32(dur), f.audio.data, true)
		f.LastDurationSec = float64(dur) / float64(f.audioRate)
		f.LastKey = false
		f.seq = f.emitNext(f.seq)
		f.baseAudio += uint64(dur)
	}
	f.audio = &pending{pts: pts, data: data, key: true}
	return out
}

// Flush emits pending video and audio samples.
func (f *Fragmenter) Flush() []byte {
	var out []byte
	if f.video != nil {
		out = append(out, buildFragment(1, f.baseVideo, f.seq, 3000, f.video.data, f.video.key)...)
		f.LastDuration = 3000
		f.LastDurationSec = 3000.0 / float64(VideoTimescale)
		f.LastKey = f.video.key
		f.seq = f.emitNext(f.seq)
		f.baseVideo += 3000
		f.video = nil
	}
	if f.audio != nil && f.audioRate > 0 {
		out = append(out, buildFragment(2, f.baseAudio, f.seq, 1024, f.audio.data, true)...)
		f.seq = f.emitNext(f.seq)
		f.baseAudio += 1024
		f.audio = nil
	}
	return out
}

// SampleMeta describes one sample for a progressive MP4 track.
type SampleMeta struct {
	Duration uint32
	Size     uint32
	Key      bool
}

func stblTables(samples []SampleMeta, chunkOffset uint32, isVideo bool) [][]byte {
	type run struct{ count, delta uint32 }
	runs := make([]run, 0)
	for _, s := range samples {
		if len(runs) > 0 && runs[len(runs)-1].delta == s.Duration {
			runs[len(runs)-1].count++
		} else {
			runs = append(runs, run{1, s.Duration})
		}
	}
	sttsBody := u32(uint32(len(runs)))
	for _, r := range runs {
		sttsBody = append(sttsBody, u32(r.count)...)
		sttsBody = append(sttsBody, u32(r.delta)...)
	}
	out := [][]byte{fullBox("stts", 0, 0, sttsBody)}
	if isVideo {
		keyCount := 0
		for _, s := range samples {
			if s.Key {
				keyCount++
			}
		}
		if keyCount > 0 && keyCount < len(samples) {
			keys := u32(uint32(keyCount))
			for i, s := range samples {
				if s.Key {
					keys = append(keys, u32(uint32(i+1))...)
				}
			}
			out = append(out, fullBox("stss", 0, 0, keys))
		}
	}
	out = append(out,
		fullBox("stsc", 0, 0, u32(1), u32(1), u32(uint32(len(samples))), u32(1)),
	)
	szBody := append(u32(0), u32(uint32(len(samples)))...)
	for _, s := range samples {
		szBody = append(szBody, u32(s.Size)...)
	}
	out = append(out,
		fullBox("stsz", 0, 0, szBody),
		fullBox("stco", 0, 0, u32(1), u32(chunkOffset)),
	)
	return out
}

func totalTicks(samples []SampleMeta) uint64 {
	var n uint64
	for _, s := range samples {
		n += uint64(s.Duration)
	}
	return n
}

func totalBytes(samples []SampleMeta) uint32 {
	var n uint32
	for _, s := range samples {
		n += s.Size
	}
	return n
}

// ProgressiveHeader builds ftyp+moov for a progressive MP4 (video only).
func ProgressiveHeader(sps, pps []byte, samples []SampleMeta) ([]byte, error) {
	return ProgressiveHeaderWithAudio(sps, pps, nil, samples, nil)
}

// ProgressiveHeaderWithAudio builds a two-track progressive MP4 header; caller writes
// video sample bytes first, then audio sample bytes inside one mdat.
func ProgressiveHeaderWithAudio(sps, pps []byte, audio *AudioConfig, videoSamples, audioSamples []SampleMeta) ([]byte, error) {
	videoDur := uint32(totalTicks(videoSamples))
	audioDur := uint32(totalTicks(audioSamples))
	movieDur := uint32(totalTicks(videoSamples) / 90)
	if audio != nil && audio.SampleRate > 0 {
		if ad := uint32(totalTicks(audioSamples) * 1000 / uint64(audio.SampleRate)); ad > movieDur {
			movieDur = ad
		}
	}
	videoBytes := totalBytes(videoSamples)
	ft := ftyp()
	build := func(headerLen uint32) []byte {
		vOff := headerLen + 8
		vstbl := stblTables(videoSamples, vOff, true)
		var astbl [][]byte
		if audio != nil {
			aOff := vOff + videoBytes
			astbl = stblTables(audioSamples, aOff, false)
		}
		moov := buildMoov(sps, pps, vstbl, audio, astbl, false, movieDur, videoDur, audioDur)
		return append(append([]byte{}, ft...), moov...)
	}
	header0 := build(0)
	header := build(uint32(len(header0)))
	if len(header) != len(header0) {
		return nil, errors.New("ukuran moov berubah")
	}
	return header, nil
}
