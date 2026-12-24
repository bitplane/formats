---
id: ogg-video
name: "Ogg video"
also_known_as: ["Ogg", "OGV", "OGM", "Ogg Media"]
kinds: ["video"]
extensions: ["ogv", "ogg", "ogm", "ogx"]
mime_types: ["video/ogg"]
platforms: ["any"]
developers: ["Xiph.Org"]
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
needs: ["date", "samples"]
---

# Ogg video

The free container by Xiph.Org with moving pictures. They are nearly always in Theora, which was made from On2's VP3. OGM is a version by others that holds the packings of AVI files.

## How to recognise it

`OggS` at the start. The first packet, mostly at offset 28, starts with 0x80 and `theora`, or in OGM with 1 and `video`.

## Versions and variants

- Ogg with Theora (`.ogv`), Dirac, or Daala as a test
- OGM (Ogg Media): any packing of Video for Windows, named by 4 letters

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it, also OGM |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [RFC 3533](https://www.rfc-editor.org/rfc/rfc3533), The Ogg Encapsulation Format: official description of the pages
- Xiph.Org, [Theora Specification](https://www.theora.org/doc/Theora.pdf): official description of the pictures
- FFmpeg, [`demuxer.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/ogg/demuxer.c), [`theora.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/ogg/demuxer/theora.c) and [`ogm.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/ogg/demuxer/ogm.c): reader

## Samples

None recorded yet.

## Original software

- ffmpeg2theora

## Related formats

- [Theora](../t/theora-video.md), the usual code of the pictures

## Technical specification

**Page.** Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `OggS` |
| 4 | 1 | version, 0 |
| 5 | 1 | 1 goes on with a packet, 2 first page of the track, 4 last page |
| 6 | 8 | place in time. The meaning depends on the packing. −1: no packet ends in this page |
| 14 | 4 | number of the track |
| 18 | 4 | number of the page |
| 22 | 4 | checksum: CRC with 0x04C11DB7, start 0, highest bit first, this field taken as 0 |
| 26 | 1 | n, number of sizes |
| 27 | n | sizes |
| 27 + n | | data |

A packet is the sum of the sizes up to the first one below 255. If the last size of a page is 255, the packet goes on in the next page of the track.

**Theora.** Three packets come first. They start with 0x80, 0x81 and 0x82, each followed by `theora`. Numbers have the high byte first.

| Offset | Size | Meaning (first packet) |
| --- | --- | --- |
| 7 | 3 | version 3, 2, n |
| 10 | 2, 2 | width and height in parts of 16 |
| 14 | 3, 3 | width and height that are shown |
| 20 | 1, 1 | x, and y counted **from the bottom**, of the shown part |
| 22 | 4, 4 | pictures in a second, as a fraction |
| 30 | 3, 3 | shape of a pixel |
| 36 | 1 | colours: 1 and 2 are the standards for NTSC and PAL |
| 37 | 3 | bits in a second |
| 40 | 2 | from the highest bit: quality (6), shift g of the time (5), size of the colours (2: 0 4:2:0, 2 4:2:2, 3 4:4:4), 0 (3) |

The second one has remarks (as in Vorbis), the third one the tables for the pictures. In the time of a page the bits from g on are the number of the last key picture and the lower g bits the pictures since then. The first picture of a film counts as 1. In files with n = 0 in the version it counts as 0.

A picture packet starts with bit 0. The next bit is 0 for a key picture. The packing is that of VP3: squares of 8 × 8 with a cosine transform, movement in half pixels from the last or the key picture, Huffman codes and a filter for the edges. The standard describes it in full. A packet of size 0 repeats the last picture.

**OGM.** The first packet: 1 (1), kind `video` (8, filled with 0), packing (4 letters), size of the rest (4), time of a picture in 100 nanoseconds (8), samples for a unit (8), length (4), size of a buffer (4), bits (2), 2 unused bytes, width (4), height (4). In the other packets the first byte has flags: bit 3 key picture, bits 6 and 7 together with bit 1 (counted as the third one) are the size of a length field that follows. Then the data as in AVI.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [RFC 3533](https://www.rfc-editor.org/rfc/rfc3533)
- [Theora Specification](https://www.theora.org/doc/Theora.pdf)
- [`demuxer.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/ogg/demuxer.c)
- [`theora.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/ogg/demuxer/theora.c)
- [`ogm.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/ogg/demuxer/ogm.c)
