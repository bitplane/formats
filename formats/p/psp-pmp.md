---
id: psp-pmp
name: "PlayStation Portable PMP"
also_known_as: ["PMP", "PMP Mod"]
kinds: ["video"]
extensions: ["pmp"]
mime_types: []
platforms: ["PlayStation Portable"]
developers: ["jonny", "David Voswinkel"]
first_released: "<=2006"
date_basis: "sourced limit: the year of the oldest version found"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["documentation"]
---

# PlayStation Portable PMP

The film file of the free player PMP Mod for the PlayStation Portable. Each picture is stored together with its pieces of sound.

## How to recognise it

The letters `pmpm` and the number 1 at the start.

## Versions and variants

- None known

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`pmpdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/pmpdec.c): reader
- PNGCrushCS, [`SPEC.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Pmp/SPEC.md): description

## Samples

None recorded yet.

## Original software

- [PMP Mod M4g3](https://archive.org/details/pmp_mod_bin_20060225), PlayStation Portable, 25 February 2006, by David Voswinkel (optixx)
- [PMP Mod 2.02](https://archive.org/details/pmp_mod_2_02.7z), PlayStation Portable, 17 July 2006, by jonny; older versions are in the same archive
- [PMP Mod AVC 1.02](https://archive.org/details/pmp_mod_avc_1_02.7z), PlayStation Portable, 23 February 2007, by jonny and madruscoe, with a list of questions and answers and a list of changes

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `pmpm` |
| 4 | 4 | version, 1 |
| 8 | 4 | pictures: 0 MPEG-4 Visual, 1 H.264 |
| 12 | 4 | number n of pictures |
| 16 | 4 | width |
| 20 | 4 | height |
| 24 | 4 | time of a picture, above the line |
| 28 | 4 | the same, below the line, in seconds |
| 32 | 4 | sound: 0 MP3, 1 AAC |
| 36 | 4 | number a of sound tracks |
| 40 | 4 | largest number of pieces of sound at a picture |
| 44 | 4 | samples in a piece of sound |
| 48 | 4 | samples in a second |
| 52 | 4 | channels, less 1 |
| 56 | 4 × n | list of the pictures |

An entry of the list is the size of a packet × 2, plus 1 for a key picture. The packets follow the list without gaps.

**Packet:**

| Size | Meaning |
| --- | --- |
| 1 | number p of pieces of sound for each track, at least 1 |
| 8 | two times by which to delay the playing |
| 4 × (1 + a × p) | size of the picture, then the sizes of the pieces of sound, one track after the other |
| | the picture, then the pieces of sound in the same order |

## Open questions and notes

- PNGCrushCS names the fields at 40 and 44 and the two delays from the original header of PMP Mod. FFmpeg skips them and takes only the lower half of the number at 36.

## Sources

- Date, makers: [PMP Mod M4g3](https://archive.org/details/pmp_mod_bin_20060225) and [PMP Mod 2.02](https://archive.org/details/pmp_mod_2_02.7z) at archive.org
- [`pmpdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/pmpdec.c)
- [`SPEC.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Pmp/SPEC.md)
