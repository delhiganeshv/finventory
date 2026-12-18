FROM golang:1.27.5-alpine3.25@sha256:5f45016684b61f62471a0fb44e9f5db16a4583df2cd2897c8e601123415c124d AS gosu
ENV CGO_ENABLED=0 GOTOOLCHAIN=local
# Build the upstream gosu 1.20 source with the patched Go standard library.
RUN go install -trimpath github.com/tianon/gosu@29b939aa5bd4dc588af765b8248f6e39150d2565

FROM postgres:18.7-alpine3.25@sha256:8b91ad9fee480dd9c050dd82285299bd6922db2a7cf19afb00fdb936ec561ce5
COPY --from=gosu /go/bin/gosu /usr/local/bin/gosu
RUN apk add --upgrade --no-cache \
        'busybox>=1.38.0-r13' 'busybox-binsh>=1.38.0-r13' 'ssl_client>=1.38.0-r13' \
    && gosu --version \
    && gosu nobody true
