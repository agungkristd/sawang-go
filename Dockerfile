# syntax=docker/dockerfile:1

FROM golang:1.27.5-alpine AS build
WORKDIR /src

COPY go.mod go.sum ./
RUN go mod download

COPY cmd ./cmd
COPY internal ./internal
RUN CGO_ENABLED=0 go build -buildvcs=false -trimpath -ldflags="-s -w" \
    -o /out/sawang ./cmd/sawang

FROM alpine:3.21
RUN apk add --no-cache ca-certificates \
    && addgroup -S sawang \
    && adduser -S -G sawang -H sawang \
    && mkdir -p /data \
    && chown sawang:sawang /data

COPY --from=build /out/sawang /usr/local/bin/sawang

ENV PORT=8080 SAWANG_DATA_DIR=/data
USER sawang
EXPOSE 8080
VOLUME ["/data"]

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD wget -q -O /dev/null "http://127.0.0.1:${PORT:-8080}/api/health" || exit 1

ENTRYPOINT ["/usr/local/bin/sawang"]
