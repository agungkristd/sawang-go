package stream

import (
	"sawang/internal/audio"
	"sawang/internal/mp4"
	"sawang/internal/rtsp"
)

// streamAudioConfig maps the camera's RTP audio codec to the codec stored in
// MP4. AAC remains passthrough; G.711 is transcoded to FLAC because browsers
// do not decode G.711 inside MP4/MSE.
func streamAudioConfig(info *rtsp.AudioInfo) *mp4.AudioConfig {
	if info == nil || info.Clock <= 0 {
		return nil
	}
	switch info.Codec {
	case rtsp.AudioCodecPCMU, rtsp.AudioCodecPCMA:
		if audio.NewFLACEncoder(g711Codec(info.Codec), uint32(info.Clock), info.Channels) == nil {
			return nil
		}
		return &mp4.AudioConfig{
			Codec:      mp4.AudioCodecFLAC,
			SampleRate: info.Clock,
			Channels:   info.Channels,
			Config:     audio.FLACStreamInfo(uint32(info.Clock), info.Channels),
		}
	default:
		if len(info.ASC) == 0 {
			return nil
		}
		return &mp4.AudioConfig{
			Codec:      mp4.AudioCodecAAC,
			SampleRate: info.Clock,
			Channels:   info.Channels,
			ASC:        append([]byte(nil), info.ASC...),
		}
	}
}

func g711Codec(codec string) audio.G711Codec {
	if codec == rtsp.AudioCodecPCMA {
		return audio.G711PCMA
	}
	return audio.G711PCMU
}

type streamAudioConverter struct {
	enc *audio.FLACEncoder
}

func newStreamAudioConverter(info *rtsp.AudioInfo) *streamAudioConverter {
	if info == nil || (info.Codec != rtsp.AudioCodecPCMU && info.Codec != rtsp.AudioCodecPCMA) {
		return nil
	}
	enc := audio.NewFLACEncoder(g711Codec(info.Codec), uint32(info.Clock), info.Channels)
	if enc == nil {
		return nil
	}
	return &streamAudioConverter{enc: enc}
}

func (c *streamAudioConverter) Convert(payload []byte) []byte {
	if c == nil || c.enc == nil {
		return nil
	}
	return c.enc.Encode(payload)
}
