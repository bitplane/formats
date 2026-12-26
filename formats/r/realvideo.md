---
id: realvideo
name: "RealVideo"
also_known_as: ["RV10", "RV20", "RV30", "RV40", "RV60", "RealVideo G2", "RealVideo 8", "RealVideo 9", "RealVideo 10", "RealMedia HD"]
kinds: ["video"]
extensions: []
mime_types: []
platforms: ["any"]
developers: ["RealNetworks"]
first_released: "1997"
date_basis: "sourced: [Wikipedia](https://en.wikipedia.org/wiki/RealVideo); 1997-02"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["documentation", "samples"]
---

# RealVideo

The video codes of RealPlayer, in five generations that share a name but not a design. The first is a form of [H.263](../h/h263-video.md), later ones resemble drafts of [H.264](../h/h264-video.md), and the last has large blocks as [H.265](../h/h265-video.md).

## How to recognise it

The code of the container tells the generation.

| Code | Player, as told by Wikipedia |
|---|---|
| `RV10` | RealPlayer 5 |
| `RV20` | RealPlayer 6 and G2 |
| `RV30` | RealPlayer 8 |
| `RV40` | RealPlayer 9 and later |
| `RV60` | RealPlayer 18, RealMedia HD |

Matroska has `V_REAL/RV10` to `V_REAL/RV40`. AVI files with `RV40` and `RV60` also exist for FFmpeg.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/rv34.c) (C) | reads all five; writes RV10 and RV20 |
| [NihAV](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-realmedia/src/codecs/rv40.rs) (Rust) | reads all five |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [rv10.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/rv10.c) (RV10 and RV20), [rv34.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/rv34.c), [rv30.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/rv30.c), [rv40.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/rv40.c) and [rv60dec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/rv60dec.c) of FFmpeg
- [rv10.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-realmedia/src/codecs/rv10.rs), [rv20.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-realmedia/src/codecs/rv20.rs), [rv30.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-realmedia/src/codecs/rv30.rs), [rv40.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-realmedia/src/codecs/rv40.rs), [rv3040.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-realmedia/src/codecs/rv3040.rs) and [rv60.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-realmedia/src/codecs/rv60.rs) of NihAV

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [RealMedia and RealVideo](../r/realmedia.md), the container
- [Matroska and WebM](../m/matroska.md), another container for it
- [H.263](../h/h263-video.md), the base of RV10 and RV20

## Technical specification

All fields have the highest bit first. Colour is 4:2:0.

### Settings from the container

They have at least 8 bytes.

| Byte | Meaning |
|---|---|
| 1 | lower 3 bits: number of other picture sizes |
| 3 | bit 0: long vectors |
| 4–7 | version, high byte first: 4 bits generation, 8 bits minor, 8 bits micro |
| 8 … | for each other size: width / 4 and height / 4 |

### Slices

A picture of RV10 to RV40 comes in slices. As the readers get it, the first byte is the number of slices less 1. Then 8 bytes for each slice follow, of which the last four are its offset from the end of this table. The table is made when the packets of the container are put together.

### Slice heads

| RV10, bits | Meaning |
|---|---|
| 1 | 1 |
| 1 | 0 = I, 1 = P |
| 1 | two pictures in one; not supported by the readers |
| 5 | quantizer, not 0 |
| 8, 8, 8 | I only, if the micro version isn't 0: first DC values of Y, U and V |
| 6, 6, 12 | first column, row, and number of macroblocks. Missing if the picture is one slice, unless 12 bits of 0 announce them |
| 3 | not used |

| RV20, bits | Meaning |
|---|---|
| 2 | 0, 1 = I, 2 = P, 3 = B |
| 1 | 0 |
| 5 | quantizer |
| 1 | edge filter, from minor version 2 on |
| 8 or 13 | time; 13 bits from minor version 2 on |
| … | number of the picture size, if there are others |
| … | first macroblock |
| 1 | way of rounding |

| RV30, bits | Meaning |
|---|---|
| 3 | 0 |
| 2 | 0, 1 = I, 2 = P, 3 = B |
| 1 | 0 |
| 5 | quantizer |
| 1 | not used by FFmpeg; 0 = edge filter for NihAV |
| 13 | time |
| 1–3 | number of the picture size; at least 1 bit even if there are no others |
| 6–13 | first macroblock |
| 1 | not used |

| RV40, bits | Meaning |
|---|---|
| 1 | 0 |
| 2 | kind, as in RV30 |
| 5 | quantizer |
| 2 | 0 |
| 2 | set of tables |
| 1 | not used by FFmpeg; 0 = edge filter for NihAV |
| 13 | time |
| 1 | not in I: 1 = the size stays |
| 3 … | width: 160, 172, 240, 320, 352, 640, 704, or 7 = free |
| 3 … | height: 120, 132, 144, 240, 288, 480; 6 and a bit = 180 or 360; 7 and a bit = 576 or free |
| 6–13 | first macroblock |

A free size is stored in bytes that are added and taken times 4. After a byte FF another one follows.

### Blocks

- **RV10, RV20:** macroblocks and coefficients of H.263. RV20 uses its better guess for blocks without other pictures.
- **RV30, RV40:** transforms of 4 × 4, blocks guessed from their neighbours in several directions, vectors in thirds (RV30) or quarters (RV40) of a pixel. A macroblock can have 16 × 16, 16 × 8, 8 × 16 or 8 × 8 parts.
- **RV60:** blocks of 64 × 64 that are split down to 8 × 8, transforms of 4 × 4, 8 × 8 and 16 × 16, one slice for each row of large blocks.

### RV60

The first byte is the number of table entries less 1. The frame begins after 9 bytes and 8 more for each entry beyond the first.

| Bits | Meaning |
|---|---|
| 2 | 3 |
| 2, 4 | profile (0), not known |
| 2 | 0 = I, 1 = P, 2 = B |
| 6 | quantizer |
| 1, 2 | 0, tool set (0) |
| 2 | way to choose the quantizer for colour |
| 1, 2 | not known |
| 24 | time |
| 11 | width / 4 − 1 |
| 11 | height / 4 |
| … | flags for old pictures, filters and a message; then the sizes of the slices |

## Open questions and notes

- **The readers differ** in the byte order of the slice offsets and, in RV60, in the lengths of the message in the head and in one code for the quantizer.
- Still to find: samples of RV60

## Sources

- [rv10.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/rv10.c)
- [rv34.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/rv34.c)
- [rv30.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/rv30.c)
- [rv40.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/rv40.c)
- [rv60dec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/rv60dec.c)
- [rv10.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-realmedia/src/codecs/rv10.rs)
- [rv20.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-realmedia/src/codecs/rv20.rs)
- [rv30.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-realmedia/src/codecs/rv30.rs)
- [rv40.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-realmedia/src/codecs/rv40.rs)
- [rv3040.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-realmedia/src/codecs/rv3040.rs)
- [rv60.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-realmedia/src/codecs/rv60.rs)
