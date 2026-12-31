// Command sawang runs the Go port of the Sawang home CCTV server.
package main

import (
	"context"
	"errors"
	"fmt"
	"log"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"sawang/internal/config"
	"sawang/internal/httpapi"
)

func main() {
	useFallbackDNS()
	useAndroidTimezone()
	cfg := config.Load()
	srv, err := httpapi.New(cfg)
	if err != nil {
		log.Fatalf("sawang: %v", err)
	}
	defer srv.Close()
	go srv.EnsureSubstreams()

	httpSrv := &http.Server{
		Addr:              fmt.Sprintf(":%d", cfg.Port),
		Handler:           srv.Handler(),
		ReadHeaderTimeout: 10 * time.Second,
	}
	go func() {
		log.Printf("Sawang Go listening on http://localhost:%d (data: %s)", cfg.Port, cfg.DataDir)
		if err := httpSrv.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
			log.Printf("server error: %v", err)
			os.Exit(1)
		}
	}()

	stop := make(chan os.Signal, 1)
	signal.Notify(stop, syscall.SIGINT, syscall.SIGTERM)
	<-stop
	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()
	_ = httpSrv.Shutdown(ctx)
}
