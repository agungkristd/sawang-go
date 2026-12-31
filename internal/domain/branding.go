package domain

import (
	"fmt"
	"regexp"
	"strings"
	"unicode/utf8"
)

type Branding struct {
	Name            string `json:"name"`
	Label           string `json:"label"`
	BackgroundColor string `json:"backgroundColor"`
	HasImage        bool   `json:"hasImage"`
	ImageVersion    string `json:"imageVersion"`
	HasLogo         bool   `json:"hasLogo"`
	LogoVersion     string `json:"logoVersion"`
}

const (
	DefaultBrandName     = "Sawang"
	MaxBrandNameRunes    = 24
	MaxBrandLabelRunes   = 40
	MaxBrandingImageSize = 2 << 20
)

var brandHexColorRE = regexp.MustCompile(`^#[0-9A-Fa-f]{6}$`)

func DefaultBranding() Branding {
	return Branding{Name: DefaultBrandName}
}

func BrandingTitle(b Branding) string {
	if strings.TrimSpace(b.Label) == "" {
		return b.Name
	}
	return b.Name + " · " + b.Label
}

func BrandingValidationError(field, msg string) error {
	return fmt.Errorf("%s: %s", field, msg)
}

func ValidateBranding(name, label, color string) (Branding, error) {
	name = strings.TrimSpace(name)
	label = strings.TrimSpace(label)
	color = strings.ToUpper(strings.TrimSpace(color))
	if name == "" {
		return Branding{}, BrandingValidationError("name", "Nama aplikasi wajib diisi.")
	}
	if utf8.RuneCountInString(name) > MaxBrandNameRunes {
		return Branding{}, BrandingValidationError("name", "Nama aplikasi maksimal 24 karakter.")
	}
	if strings.ContainsAny(name, "\r\n\t") {
		return Branding{}, BrandingValidationError("name", "Nama aplikasi berisi karakter yang tidak didukung.")
	}
	if utf8.RuneCountInString(label) > MaxBrandLabelRunes {
		return Branding{}, BrandingValidationError("label", "Label lokasi maksimal 40 karakter.")
	}
	if strings.ContainsAny(label, "\r\n\t") {
		return Branding{}, BrandingValidationError("label", "Label lokasi berisi karakter yang tidak didukung.")
	}
	if color != "" && !brandHexColorRE.MatchString(color) {
		return Branding{}, BrandingValidationError("backgroundColor", "Warna latar harus format #RRGGBB.")
	}
	return Branding{Name: name, Label: label, BackgroundColor: color}, nil
}
