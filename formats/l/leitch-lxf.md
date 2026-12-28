---
id: leitch-lxf
name: "Leitch LXF"
also_known_as: ["LXF", "VR native stream"]
kinds: ["video"]
extensions: ["lxf"]
mime_types: []
platforms: ["broadcast video server"]
developers: ["Leitch", "Harris"]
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

# Leitch LXF

The film file of video servers for television by Leitch, later Harris. It is a row of packets with pictures in MPEG, DV or JPEG and plain sound.

## How to recognise it

`LEITCH` and two bytes 0 at the start.

## Versions and variants

- Version 0, with heads of 60 bytes
- Version 1, with heads of 72 bytes

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`lxfdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/lxfdec.c): reader
- PNGCrushCS, [`SPEC.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Lxf/SPEC.md): description

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [LEGO Digital Designer model](../l/lego-digital-designer.md) shares the ending `.lxf`

## Technical specification

Numbers have the low byte first. The file is a row of packets, each with this head:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 8 | `LEITCH`, 0, 0 |
| 8 | 4 | version, 0 or 1 |
| 12 | 4 | size h of the head |
| 16 | 4 | kind: 0 picture, 1 sound, 2 information |
| 20 | 20 or 12 | start and length in time, 12 bytes in version 0 |
| f | | fields of the kind, with f = 40 in version 1 and 32 in version 0 |

All numbers of 4 bytes in the head added up give 0.

**Picture**, from f on: format (4), size of the picture (4), 4 bytes, size a (4), 4 bytes, size b (4). After the head come a + b bytes of other data (hidden text rows and notes) and then the picture. Bits 22–23 of the format are 0 or 1 for a key picture, 2 and 3 for the others.

**Sound**, from f on (in version 0 from f + 8 on): format (4), one bit for each track (4), size of a track (4). The lowest 6 bits of the format and the next 6 bits are both the bits of a sample: 16, 20, 24 or 32. The tracks follow one after the other, each as a whole. There are 48,000 samples in a second. With 20 bits two samples lie in 5 bytes, lowest bits first.

**Information**, from f on: 4 bytes and the size of the data (4). The first packet of the file is one, with 120 bytes:

| Offset | Size | Meaning |
| --- | --- | --- |
| 32 | 4 | length in pictures |
| 40 | 4 | bits 0–3 packing of the pictures, bits 14–21 data rate in Mbit |
| 56 | 2 | day of the recording |
| 58 | 2 | day until which it is kept |
| 116 | 4 | bits 4–5: c. There are 2 to the power of c + 1 sound tracks |

All other bytes of the 120 are not known here. A day has the year since 1900 (7 bits), the month (4 bits) and the day (5 bits), from the lowest bit on.

| Packing | Meaning |
| --- | --- |
| 0 | JPEG |
| 1 | MPEG-1 |
| 2, 3, 9 | MPEG-2, with 4:2:0, 4:2:2 and 4:2:2 |
| 4, 5, 6 | DV with 25 Mbit, DVCPRO, DVCPRO50 |
| 7, 8 | plain pictures for transparency |

By PNGCrushCS 10 to 13 are H.264.

## Open questions and notes

- Pictures in a second aren't stored. FFmpeg tells it from the sound: a packet of 8008 samples means 30000/1001, else 25.
- PNGCrushCS counts the length of 120 bytes and the fields as FFmpeg does, and says 5 to 9 are all kinds of DV. FFmpeg gives the table above.

## Sources

- Date: no source
- [`lxfdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/lxfdec.c)
- [`SPEC.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Lxf/SPEC.md)
