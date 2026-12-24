---
id: smjpeg
name: "SMJPEG"
also_known_as: ["SDL Motion JPEG"]
kinds: ["video"]
extensions: ["mjpg", "mjpeg"]
mime_types: []
platforms: ["Linux", "Windows"]
developers: ["Loki"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "developer"]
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

## Samples

None recorded yet.

## Original software

None recorded yet.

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

**Film:** blocks with a name (4), a time in milliseconds (4), the size of the data (4) and the data. `vidD` is a picture, a whole JPEG file. `sndD` is sound. `DONE`, which has nothing after it, ends the film.

## Open questions and notes

- This rests on one reader. PNGCrushCS has a second one, which wasn't compared.
- FFmpeg calls the format "Loki SDL MJPEG". Nothing more about its maker was found.

## Sources

- Date: no source
- [`smjpegdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/smjpegdec.c)
- [`smjpeg.h`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/smjpeg.h)
