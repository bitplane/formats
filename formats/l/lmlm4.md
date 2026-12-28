---
id: lmlm4
name: "LMLM4"
also_known_as: ["Linux Media Labs MPEG4"]
kinds: ["video"]
extensions: ["lml"]
mime_types: []
platforms: ["Linux"]
developers: ["Linux Media Labs"]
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
needs: ["date", "samples", "original software", "documentation", "developer"]
---

# LMLM4

The file of a video capture card by Linux Media Labs. It is a row of packets with pictures in MPEG-4 and sound in MPEG-1 Layer II.

## How to recognise it

Bytes 0 and 1 are 0, bytes 2 and 3 are one of 0, 1, 2 and 4, and the size at 4 is above 0 and at most 1 MB. For a picture the bytes 0, 0, 1 follow at 8. For sound the first 15 bits at 8 are 1 except for the last one (0xFFFC or 0xFFFD).

## Versions and variants

- None known

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`lmlm4.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/lmlm4.c): reader

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched. The maker's site doesn't admit automated readers, so it was not looked at.

## Related formats

None known.

## Technical specification

There is no head. The file is a row of packets. Numbers have the high byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 2 | number of the channel |
| 2 | 2 | kind: 0 key picture, 1 picture with changes from an earlier one, 2 picture with changes from both sides, 4 sound |
| 4 | 4 | size s, these 8 bytes included |
| 8 | s − 8 | data |
| s | | filled up to a multiple of 512 bytes |

The pictures are in MPEG-4 Visual (ISO/IEC 14496-2), 30000/1001 in a second. The sound is MPEG-1 Layer II. Width, height and the rate of the sound are only in the packed data.

## Open questions and notes

- This rests on one reader. PNGCrushCS has a second one, which wasn't compared.

## Sources

- Date: no source
- [`lmlm4.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/lmlm4.c)
