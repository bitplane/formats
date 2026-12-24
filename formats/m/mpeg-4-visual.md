---
id: mpeg-4-visual
name: "MPEG-4 Visual"
also_known_as: ["MPEG-4 Part 2", "ISO/IEC 14496-2", "DivX", "Xvid"]
kinds: ["video"]
extensions: ["m4v"]
mime_types: []
platforms: ["any"]
developers: ["ISO/IEC (MPEG)"]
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
needs: ["the standard itself", "a date", "samples"]
---

# MPEG-4 Visual

The first video code of MPEG-4, best known through the programs DivX and Xvid. Nearly all streams have plain rectangular pictures and use a code close to [H.263](../h/h263-video.md). The standard also describes pictures with free outlines, moving meshes and still textures. The later [H.264](../h/h264-video.md) is another part of the same family of standards and has a different stream.

## How to recognise it

A stream alone in a file holds start codes of the form 00 00 01 and one byte. Typical are 00–1F (object) followed by 20–2F (layer), and B6 (picture). B0 (sequence) may stand at the beginning.

| Container | Code |
|---|---|
| AVI | `XVID`, `DIVX`, `DX50`, `FMP4`, `MP4S`, `M4S2`, `MP4V`, `3IV2`, the number 4 and some forty others |
| QuickTime, MP4 | `mp4v`, `DIVX`, `XVID`, `3IV2`. The heads lie in the box `esds` |
| Matroska | `V_MPEG4/ISO/SP`, `V_MPEG4/ISO/ASP`, `V_MPEG4/ISO/AP` |

`DIV3` and `MP43` are another code, see [Microsoft MPEG-4 and Windows Media Video 7 and 8](../m/ms-mpeg4-video.md).

## Versions and variants

| Kind | Contents |
|---|---|
| Simple | I and P pictures |
| Advanced Simple | also B pictures, quarter pixels, movement of the whole picture, half-pictures |
| Simple Studio | higher quality with another block code; read by FFmpeg |

- **DivX in AVI** may pack a B picture together with the next P picture in one chunk of the file. The next chunk is then nearly empty. The user data tells this with a `p` at the end.
- **Short head:** the standard allows a baseline H.263 stream in place of its own heads.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/mpeg4videodec.c) (C) | reads and writes it; other shapes than rectangles are not decoded |
| [NihAV](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-mpeg/src/codecs/mpeg4asp_bitstream.rs) (Rust) | reads streams with whole frames; no half-pictures and no partitioned data |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [mpeg4videodec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/mpeg4videodec.c) and [m4vdec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/m4vdec.c) of FFmpeg
- [mpeg4asp_bitstream.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-mpeg/src/codecs/mpeg4asp_bitstream.rs) of NihAV

The standard, ISO/IEC 14496-2, is sold. It was not opened for this page.

## Samples

None recorded yet.

## Original software

DivX and Xvid.

## Related formats

- [H.263](../h/h263-video.md), the base of its block code
- [Microsoft MPEG-4 and Windows Media Video 7 and 8](../m/ms-mpeg4-video.md), Microsoft's versions made from early drafts
- [H.264 / AVC video](../h/h264-video.md), the later video code of MPEG-4
- [Audio Video Interleave (AVI)](../a/audio-video-interleave.md), [MP4 and the ISO base media format](../m/mp4-iso-media.md) and [Matroska and WebM](../m/matroska.md), where these streams lie

## Technical specification

All fields have the highest bit first. After each part, bits fill up to the next byte.

### Start codes

| Last byte | Meaning |
|---|---|
| 00–1F | object |
| 20–2F | layer head |
| B0, B1 | begin and end of the sequence; B0 is followed by profile (4 bits) and level (4 bits) |
| B2 | user data |
| B3 | group of pictures |
| B5 | object head: version, kind and colours |
| B6 | picture |

### Layer head

| Bits | Meaning |
|---|---|
| 1 | every picture can be decoded alone |
| 8 | kind of object |
| 1 [+ 4 + 3] | set: version and priority. Without them the version is 1 |
| 4 [+ 8 + 8] | shape of a pixel; 15 = own numbers for width and height follow |
| 1 [+ …] | set: colour (2 bits, 1 = 4:2:0), a bit for "no B pictures", and a bit for 79 more bits about the buffer |
| 2 | outline: 0 = rectangle |
| 1, 16, 1 | bit 1, ticks per second, bit 1 |
| 1 [+ t] | set: ticks per picture, fixed |
| 1, 13, 1, 13, 1 | width and height, with a bit 1 before, between and after |
| 1 | half-pictures |
| 1 | no overlapping vectors |
| 1 or 2 | sprites: 1 bit in version 1, else 2; 0 = none, 1 = still background, 2 = movement of the whole picture. With 2 follow 6 bits for the number of points, 2 for the precision, 1 for a change of brightness |
| 1 [+ 4 + 4] | set: other than 8 bits; bits of the quantizer, bits of a pixel |
| 1 | which quantizer: 0 = as in H.263, 1 = with weights as in MPEG. With 1 follow a bit and a table for whole blocks, a bit and a table for differences. A table ends after 64 bytes or at a byte 0; the last weight then fills the rest |
| 1 | not in version 1: vectors in quarter pixels |
| 1 [+ …] | clear: numbers for estimating the work follow |
| 1 | no marks inside a picture |
| 1 [+ 1] | set: partitioned data; then a bit for codes that can be read backwards |
| 1, 1 | not in version 1: two modes for bad lines and low resolution |
| 1 | several layers of quality |

t is the number of bits that the value ticks per second − 1 needs, at least 1.

### Picture head

| Bits | Meaning |
|---|---|
| 2 | kind: 0 I, 1 P, 2 B, 3 S (with sprite) |
| … | a bit 1 for each full second since the last one, then a 0 |
| 1, t, 1 | bit 1, ticks within the second, bit 1 |
| 1 | 0: nothing stored, the last picture stays |
| 1 | P, and S with movement of the whole picture: how half pixels are rounded |
| 3 | from which quantizer on the first values of blocks use the common code |
| 1, 1 | half-pictures only: upper one first; other order of values |
| … | S only: the points of the movement |
| 5 | quantizer |
| 3 | not in I: range of the forward vectors |
| 3 | B only: range of the backward vectors |

Then the macroblocks follow, of 16 × 16 pixels each, from left to right and from top to bottom.

### Macroblocks and blocks

Four blocks of brightness and one each of Cb and Cr, 8 × 8, with the cosine transform. The codes for the kind, the pattern and the vectors are those of H.263. New are:

- The first value of a whole block, and if a bit says so also the first row or column, are guessed from the block to the left or above. This also picks one of three orders for the values.
- Whole blocks have a table of codes of their own for run, value and "last".
- There are three escapes. The first adds something to the value, the second to the run; the third stores last (1 bit), run (6), a bit 1, the value with sign (12) and a bit 1.
- In B pictures a macroblock can take over the vectors of the next P picture, scaled by time.

If marks are allowed, a picture can be cut into packets. A packet begins after at least 16 zero bits and a 1. It holds the number of the macroblock, the quantizer and optionally the time again.

### User data

Programs leave their name here. FFmpeg looks for `DivX` with version and build number, `XviD` and a number, and `Lavc` with its version, and then allows for known faults of these writers.

## Open questions and notes

- **The readers differ** in t if the ticks minus 1 are a power of two, such as 17 ticks: FFmpeg reads 5 bits, NihAV 4.
- NihAV reads 26 more bits and markers for a still background sprite; FFmpeg says that it doesn't support these.
- The code tables are in FFmpeg and NihAV; they weren't compared for this page.

## Sources

- Date: no source
- [mpeg4videodec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/mpeg4videodec.c)
- [m4vdec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/m4vdec.c)
- [mpeg4asp_bitstream.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-mpeg/src/codecs/mpeg4asp_bitstream.rs)
