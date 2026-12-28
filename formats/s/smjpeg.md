---
id: smjpeg
name: "SMJPEG"
also_known_as: ["SDL Motion JPEG"]
kinds: ["video"]
extensions: ["mjpg", "mjpeg"]
mime_types: []
platforms: ["Linux", "Windows"]
developers: ["Loki Entertainment Software"]
first_released: "<=1999"
date_basis: "sourced limit: the date of its README"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# SMJPEG

A simple film file with pictures in JPEG and sound in ADPCM.

## How to recognise it

The 8 bytes 0x00 0x0A `SMJPEG` at the start.

## Versions and variants

- None known

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays, converts and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`smjpegdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/smjpegdec.c) and [`smjpeg.h`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/smjpeg.h): reader
- [`SMJPEG.txt`](https://github.com/icculus/smjpeg/blob/8c6ce38e22cdcfe0ed6890dcef4edd2acfe377a1/SMJPEG.txt), Loki's own description
- [`smjpeg_encode.c`](https://github.com/icculus/smjpeg/blob/8c6ce38e22cdcfe0ed6890dcef4edd2acfe377a1/smjpeg_encode.c) and [`smjpeg_decode.c`](https://github.com/icculus/smjpeg/blob/8c6ce38e22cdcfe0ed6890dcef4edd2acfe377a1/smjpeg_decode.c): writer and reader

## Samples

None recorded yet.

## Original software

Loki's library and its small tools, with the source:

- [smjpeg](https://github.com/icculus/smjpeg/tree/8c6ce38e22cdcfe0ed6890dcef4edd2acfe377a1), up to 0.2.2 of October 2003, with its history: `smjpeg_encode` makes the films, `smjpeg_decode` plays them. Its [home page](https://icculus.org/smjpeg/)
- [0.2.1](http://web.archive.org/web/20010626055447/http://www.lokigames.com:80/development/download/smjpeg/smjpeg-0.2.1-1.src.rpm) and [0.1.2](http://web.archive.org/web/20060110221847/http://www.lokigames.com:80/development/download/smjpeg/smjpeg-0.1.2.tar.gz) from Loki's own site

## Related formats

- [Motion JPEG](../m/mjpeg-video.md), the code of the pictures

## Technical specification

Numbers have the high byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 8 | 0x00 0x0A `SMJPEG` |
| 8 | 4 | version, 0 |
| 12 | 4 | length in milliseconds |
| 16 | | head blocks, up to `HEND` |

**Head blocks:** name (4), then the size of the data (4) and the data. `HEND` has neither size nor data, and the film follows it.

| Name | Data |
| --- | --- |
| `_TXT` | a comment |
| `_SND` | samples in a second (2), bits of a sample (1), channels (1), name of the packing (4) |
| `_VID` | number of pictures (4), width (2), height (2), name of the packing (4), `JFIF` |

**Film:** blocks with a name (4), a time in milliseconds (4), the size of the data (4) and the data. `vidD` is a picture, a whole JPEG file. `sndD` is sound; packed sound (`APCM`) starts with the last value (2), an index (1) and an unused byte. `DONE`, which has nothing after it, ends the film.

## Open questions and notes

- FFmpeg calls the format "Loki SDL MJPEG".
- PNGCrushCS has another reader, which wasn't compared.

## Sources

- Date: [README](https://github.com/icculus/smjpeg/blob/8c6ce38e22cdcfe0ed6890dcef4edd2acfe377a1/README), dated 11 August 1999
- [`smjpegdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/smjpegdec.c)
- [`smjpeg.h`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/smjpeg.h)
- [`SMJPEG.txt`](https://github.com/icculus/smjpeg/blob/8c6ce38e22cdcfe0ed6890dcef4edd2acfe377a1/SMJPEG.txt)
