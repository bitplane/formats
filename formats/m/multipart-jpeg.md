---
id: multipart-jpeg
name: "Multipart JPEG"
also_known_as: ["MJPEG over HTTP", "mpjpeg"]
kinds: ["raster"]
extensions: ["jpg"]
mime_types: []
platforms: []
developers: []
first_released: "1995"
date_basis: "sourced; Netscape brought in the way of sending it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["multipartJPEG"]
opened_by: "open tool"
status: researched
needs: ["versions", "samples"]
---

# Multipart JPEG

A row of JPEG pictures with short text headers between them. Web cameras send video this way, and a file is what you get when you save the stream.

## How to recognise it

Text and pictures take turns. Each picture has text in front of it with `Content-type: image/jpeg`, and the parts are separated by a line that begins with `--`.

Names other tools give it: `MIME multipart JPEG (mpjpeg)`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| FFmpeg (`mpjpeg`) | reads and writes |
| foremost | takes out the JPEG pictures by their signature |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [RFC 2046](https://datatracker.ietf.org/doc/html/rfc2046): how messages with several parts are written
- [Motion JPEG on Wikipedia](https://en.wikipedia.org/wiki/Motion_JPEG): how it is sent over the web

## Samples

- [dexvert samples: multipartJPEG](https://sembiance.com/fileFormatSamples/image/multipartJPEG/)

## Original software

FFmpeg writes such files.

## Related formats

- [JPEG](../j/jpeg.md): the pictures

## Technical specification

The web server calls the stream `multipart/x-mixed-replace` and names the separator. Each part has a few lines of text, an empty line, and one complete JPEG file.

## Open questions and notes

None recorded yet.

## Sources

- [dexvert: `src/format/image/multipartJPEG.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/multipartJPEG.js)
- Date: <https://en.wikipedia.org/wiki/Push_technology>
- <https://en.wikipedia.org/wiki/Motion_JPEG>
- [ffmpeg: `libavformat/mpjpegdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/mpjpegdec.c)
