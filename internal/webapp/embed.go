// Package webapp embeds the built Sawang frontend assets.
package webapp

import (
	"embed"
	"io/fs"
)

//go:embed all:assets
var embedded embed.FS

// FS returns the embedded web root (index.html, app.js, app.css, icons/...).
func FS() fs.FS {
	sub, err := fs.Sub(embedded, "assets")
	if err != nil {
		panic(err)
	}
	return sub
}
