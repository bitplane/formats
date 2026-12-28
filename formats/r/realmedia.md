---
id: realmedia
name: "RealMedia and RealVideo"
also_known_as: ["RM", "RMVB", "IVR", "Internet Video Recording"]
kinds: ["video"]
extensions: ["rm", "rmvb", "rv", "ivr", "rmf"]
mime_types: []
platforms: ["Windows", "Classic Mac OS", "Unix"]
developers: ["RealNetworks"]
first_released: "<=1997"
date_basis: "sourced limit: the year RealVideo came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# RealMedia and RealVideo

The container of RealPlayer, widely used for films on slow connections around 2000. The pictures are in RealVideo. IVR files are recordings that RealPlayer made of a stream. They have another frame with the same data in it.

## How to recognise it

`.RMF` at the start (`.RMP` in some). IVR: `.REC` and 0, or `.R1M`, 0, 1, 1.

## Versions and variants

- RealVideo 1.0 (`RV10`, `RV13`), G2 (`RV20`), 8 (`RV30`), 9 and 10 (`RV40`)
- `.rmvb`: the number of bits changes with the pictures
- `.ivr`: one recording (`.REC`) or several (`.R1M`)

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it, also IVR |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`rmdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/rmdec.c): reader for both frames
- PNGCrushCS, [notes on IVR](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Ivr/README.md): description

## Samples

- FFmpeg's sample collection, [`real`](https://samples.ffmpeg.org/real/)

## Original software

- [RealEncoder 5.0 to 5.1](https://archive.org/details/RealEncoder5.0-5.0.1-5.1) (1997)
- [RealProducer Plus G2](https://archive.org/details/realnetworks-realproducer-plus-g2) (1998)
- [RealProducer 6.0 to 8.51](https://archive.org/details/RealProducer6.0-G2-6.1-G2-7.0-8.0-8.5-8.51) (several versions)
- [RealProducer 10](https://archive.org/details/RealProducer10) (2004)
- [RealPlayer 4.0.1 to 8](https://archive.org/details/RealPlayer4.0.1-5.0-6.0-G2-7-8) (several versions, from 1997)

## Related formats

- [RealVideo](../r/realvideo.md), the codes of the pictures

## Technical specification

Numbers have the high byte first.

**RealMedia** is a row of parts: name (4), size with these 8 bytes (4), version (2), data.

| Name | Data |
| --- | --- |
| `.RMF` | version of the file (4), number of parts (4) |
| `PROP` | highest and average number of bits in a second (4, 4), largest and average packet (4, 4), number of packets (4), length in milliseconds (4), time to wait (4), place of `INDX` (4), place of `DATA` (4), number of tracks (2), flags (2) |
| `CONT` | title, author, rights, remark: each a size (2) and text |
| `MDPR` | track: number (2), highest and average bits (4, 4), largest and average packet (4, 4), start, time to wait, length (4 each), name and MIME type (each a size of 1 byte and text), size of the description (4), description |
| `DATA` | number of packets (4), place of the next `DATA` (4), packets |
| `INDX` | version 0: number of entries (4), number of the track (2), place of the next `INDX` (4), entries: version 0 (2), time (4), place (4), number of the packet (4) |

**Description of pictures:** size (4), `VIDO`, packing (4 letters), width (2), height (2), bits of a pixel (2), 4 unknown bytes, pictures in a second (4, with 16 bits behind the point), data for the packing. If the description starts with `MLTI`, it has several versions of the track for different speeds.

**Packet:** version 0 (2), size with this head (2), number of the track (2), time in milliseconds (4), group (1), flags (1: 2 key picture), data.

**Data of pictures.** A picture is cut into slices. The first byte has the kind in the upper 2 bits:

| Kind | Meaning |
| --- | --- |
| 0 | part of a picture. Number of the part (1), size of the picture, place of the part, number of the picture (1), data |
| 1 | a whole picture. One byte, then the data |
| 2 | last part. As 0, but in place of the place stands the size of this part |
| 3 | one of several whole pictures. Size, time, number of the picture (1), data. Another one can follow |

Size and place have 2 bytes: bit 15 is ignored, and if bit 14 is 1 the lower 14 bits are the number. Otherwise 2 more bytes follow, and all together have 30 bits.

**IVR.** `.R1M` files start with `.R1M`, 0, 1, 1, a size n (4), n + 5 bytes, then places of recordings (8 each) up to 0. At a place stand 1 (1), a size n (4), n bytes, 2 (1), 16 bytes and then a recording. FFmpeg takes the last place.

A recording: `.REC`, 0, number of facts (4). A fact: kind (1), size of the name (4), name, size of the value (4), value. Kinds: 3 a number (4), 4 bytes, 5 text. `StreamCount` is the number of tracks. For each one follow 1 (1), a number of facts (4) and the facts. `OpaqueData` is the description from above. Then 6 (1), 12 bytes, and the place of the data (8, counted from `.REC`). There stand 8 (1) and 8 bytes, then the packets: 2 (1), time (4), track (2), flags (4), size (4), 4 bytes, data as above. 7 and eight 0 bytes are the end.

## Open questions and notes

- How the pictures are packed is on the page [RealVideo](../r/realvideo.md). RV30 and RV40 are close to H.264, the older ones to H.263.
- In version 2 the place of `INDX` in `PROP` and the places in `INDX` have 8 bytes, `INDX` has 4 more bytes before its entries, and `DATA` has 12 more bytes before the place of the next `DATA`.
- FFmpeg names only some of the fields that it skips. Their meaning is from its remarks.

## Sources

- Date: <https://en.wikipedia.org/wiki/RealVideo>
- [`rmdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/rmdec.c)
- [notes on IVR](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Ivr/README.md)
