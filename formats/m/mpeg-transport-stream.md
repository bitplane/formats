---
id: mpeg-transport-stream
name: "MPEG transport stream"
also_known_as: ["TS", "M2TS", "MTS", "TRP"]
kinds: ["video"]
extensions: ["ts", "m2ts", "mts", "trp", "tp"]
mime_types: ["video/mp2t"]
platforms: ["any"]
developers: ["ISO/IEC (MPEG)"]
first_released: "1995"
date_basis: "sourced: the first edition of the standard"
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

# MPEG transport stream

The form in which digital TV is sent. It is a row of small packets of the same size, so that a receiver can start at any place and lose a part without harm. Recordings of TV programmes, Blu-ray Discs and many cameras use it as a file.

## How to recognise it

The byte 0x47 at 0 and at each multiple of 188 after it. M2TS: at 4, and each 192 bytes.

## Versions and variants

- 188 bytes for a packet
- 192 bytes: a time (4) in front, on Blu-ray (`.m2ts`) and from AVCHD cameras (`.mts`)
- 204 bytes: 16 bytes against errors after the packet
- `.trp` and `.tp` are other endings for recordings by receivers. The contents are the same

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays, converts and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ITU-T H.222.0](https://www.itu.int/rec/T-REC-H.222.0), the same text as ISO/IEC 13818-1: official description, free (edition of 2023)
- FFmpeg, [`mpegts.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/mpegts.c): reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [MPEG program stream](../m/mpeg-program-stream.md) has the same pieces of tracks (PES)
- [MPEG-2 video](../m/mpeg-2-video.md), [H.264](../h/h264-video.md), [H.265](../h/h265-video.md) and [VC-1 and Windows Media Video 9](../v/vc1-video.md), codes of the pictures

## Technical specification

**Packet,** bits from the highest one:

| Bits | Meaning |
| --- | --- |
| 8 | 0x47 |
| 1 | the packet is damaged |
| 1 | a new piece starts here |
| 1 | priority |
| 13 | number (PID) |
| 2 | locked if not 0 |
| 2 | 1 data, 2 extra field, 3 extra field and data |
| 4 | counter for this number |

The extra field is its size (1), flags and data, among them a clock (PCR). The rest of the 188 bytes is data.

**How to find the pictures:**

1. Packets with the number 0 hold the list of programmes (PAT). Where a new piece starts, the first byte tells how many bytes to skip. Then: 0 (1), size in the lower 12 bits (2), number of the stream (2), version (1), section and last section (1, 1), for each programme its number (2; 0 is not a programme but the list of the network) and the PID of its description in the lower 13 bits (2), checksum (4).
2. The description of a programme (PMT) has 2 as its first byte, the same fields, PID of the clock (2), size of extra data in the lower 12 bits (2), extra data. Then for each track: kind (1), PID (2), size of extra data (2), extra data.
3. The data of all packets with this PID, put together, are pieces of the track as in [MPEG program stream](../m/mpeg-program-stream.md): 0, 0, 1, a byte for the kind, size (2, 0 for pictures of any size), flags, times, data.

| Kind | Packing |
| --- | --- |
| 0x01, 0x02 | MPEG-1, MPEG-2 pictures |
| 0x03, 0x04 | MPEG sound |
| 0x0F | AAC |
| 0x10 | MPEG-4 pictures |
| 0x1B | H.264 |
| 0x24 | H.265 |
| 0x33 | H.266 |
| 0x81 | AC-3 (not in the standard, from FFmpeg) |
| 0xEA | VC-1 (the same) |

Packets with the number 0x1FFF are filling.

## Open questions and notes

None recorded yet.

## Sources

- [ITU-T H.222.0](https://www.itu.int/rec/T-REC-H.222.0)
- [`mpegts.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/mpegts.c)
