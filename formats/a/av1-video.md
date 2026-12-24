---
id: av1-video
name: "AV1 video"
also_known_as: ["AV1", "OBU", "IVF"]
kinds: ["video"]
extensions: ["obu", "ivf", "av1"]
mime_types: ["video/AV1"]
platforms: ["any"]
developers: ["Alliance for Open Media"]
first_released: "2018"
date_basis: "sourced: the year the standard came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# AV1 video

A free packing for moving pictures by a group of large internet firms. On the web it is mostly found in MP4 and WebM files. Test files and tools use the bare units or the small IVF container, which are described here.

## How to recognise it

Bare units: 0x12, 0, 0x0A at the start. IVF: `DKIF` at the start and `AV01` at 8.

## Versions and variants

- Bare units with sizes ("Section 5")
- Length-delimited ("Annex B")
- IVF, also used for VP8 (`VP80`) and VP9 (`VP90`)
- [AVIF](../a/avif.md) holds still pictures in AV1

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays, converts and writes it |
| [dav1d](https://code.videolan.org/videolan/dav1d) | unpacks it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Alliance for Open Media, [AV1 Bitstream & Decoding Process Specification](https://aomediacodec.github.io/av1-spec/): official description, free. Annex B has the second form of the file
- FFmpeg, [`av1dec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/av1dec.c) and [`ivfdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/ivfdec.c): reader for the files

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Matroska and WebM](../m/matroska.md) and [MP4 and the ISO base media format](../m/mp4-iso-media.md) can hold it

## Technical specification

**Unit (OBU).** Bits from the highest one: 0 (1), kind (4), extension follows (1), size follows (1), 0 (1). Extension: level in time (3), level in space (2), 0 (3). The size is a number of 7 bits for each byte, lowest part first; bit 7 tells that more follows (LEB128).

| Kind | Meaning |
| --- | --- |
| 1 | head of the sequence: profile, largest size, bits, colours |
| 2 | start of a new time |
| 3 | head of a picture |
| 4 | group of tiles |
| 5 | other facts, for example about brightness |
| 6 | a picture: head and tiles in one |
| 7 | head of a picture once more |
| 8 | list of tiles |
| 15 | filling |

- *Section 5:* units one after the other, all with sizes. Each time starts with kind 2.
- *Annex B:* size of all units of a time, size of all units of a picture, size of a unit, unit. All are numbers as above. The size inside of the unit can then be missing.

**IVF,** low byte first:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `DKIF` |
| 4 | 2 | version, 0 |
| 6 | 2 | size of this head, 32 |
| 8 | 4 | packing |
| 12 | 2, 2 | width, height |
| 16 | 4, 4 | units of time in a second, as a fraction: upper and lower number |
| 24 | 4 | number of pictures |
| 28 | 4 | unused |

Each picture: size without this head (4), time (8), data.

**How pictures are packed,** in short: squares of 128 or 64 pixels are cut in up to ten ways down to 4 × 4. Each part is guessed from its neighbours or from up to two of eight stored pictures, with movement in 1/8 pixel. The difference goes through one of several transforms (cosine, sine, none) and is packed with an arithmetic coder for up to 16 symbols whose chances learn. Three filters follow, and film grain can be added at the end.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/AV1>
- [AV1 Bitstream & Decoding Process Specification](https://aomediacodec.github.io/av1-spec/)
- [`av1dec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/av1dec.c)
- [`ivfdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/ivfdec.c)
