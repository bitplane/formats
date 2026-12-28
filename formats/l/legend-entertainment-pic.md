---
id: legend-entertainment-pic
name: "PIC pictures and cutscenes (Legend Entertainment)"
also_known_as: ["Companions of Xanth cutscene"]
kinds: ["animation", "raster"]
extensions: ["pic"]
mime_types: []
platforms: ["DOS"]
developers: ["Legend Entertainment"]
first_released: "<=1993"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# PIC pictures and cutscenes (Legend Entertainment)

A row of pictures in one file, used in the adventure games of Legend Entertainment. In Companions of Xanth the files `XANTH_91.PIC` to `XANTH_99.PIC` hold cutscenes. A picture can replace a part of the one before or change its pixels with "exclusive or". Each is packed with the Data Compression Library of PKWARE.

## How to recognise it

There is no signature. The file starts with a list of entries of 12 bytes. The first number (4 bytes, low byte first) is the offset of the first picture and is equal to the end of the list or lies after it.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts the cutscenes of Companions of Xanth, and pictures of other games of the maker "with some degree of success" |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), files `src/input/decoders/xanth.rs` and `src/input/util/dcl.rs`: a reader

## Samples

- [Companions of Xanth, CD demo 1.2](https://archive.org/details/XANTH_zip): has `XANTH_90.PIC`, `XANTH_91.PIC`, `XANTH_92.PIC`, `XANTH_98.PIC` and `XANTH_99.PIC`, and `XANTH_00.PIC` to `XANTH_05.PIC`

## Original software

- [Companions of Xanth, CD demo 1.2](https://archive.org/details/XANTH_zip) (Legend Entertainment, 1993, DOS)
- [Companions of Xanth, demo](https://archive.org/details/Xanth_demo) (DOS): disc image
- [Companions of Xanth, disk images](https://archive.org/details/001809-CompanionsOfXanth) (DOS), and [a second set](https://archive.org/details/001336-CompanionsOfXanth)
- [Legend Entertainment game collection](https://archive.org/details/legend_entertainment_company_game_collection): has versions 1.0, 1.1 and 1.2 of Companions of Xanth
- [Shannara](https://archive.org/details/msdos_Shannara_1995) (1995, DOS): also has `.PIC` files; whether they have the same layout isn't known

None of them was opened for this page.

## Related formats

- [Q video (Legend Entertainment)](../l/legend-entertainment-q.md) is the film format of later games.

## Technical specification

Numbers have the low byte first.

**List.** Each entry has 12 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | offset of the picture in the file; 0 ends the list |
| 4 | 1 | not 0: the picture has a place |
| 5 | 1 | flags |
| 6 | 2 | width |
| 8 | 2 | height |
| 10 | 2 | unknown |

| Flag | Meaning |
|---|---|
| low 4 bits | 3 in all pictures that the tool can read, probably the packing |
| 0x10 | a palette stands in front of the pixels |
| 0x40 | the pixels are combined with the old ones by "exclusive or". Without it they replace them |

An entry with the width or height 0 has no picture and repeats the last one.

**Picture:**

1. only if the byte at 4 isn't 0: left column and top row (2 bytes each). Without them the picture stands at the top left
2. only with flag 0x10: 768 bytes of colours, red, green, blue up to 63
3. the packed pixels, up to the offset of the next picture or to the end of the file

Unpacked there are width × height pixels, row by row from the top. The screen of the cutscenes has 320 × 200 pixels; what stands outside is cut off. The tool shows 10 pictures in a second. The file has no value for it that is known.

**Packing (PKWARE Data Compression Library, "implode").**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | 0: a plain byte has 8 bits. 1: plain bytes have codes |
| 1 | 1 | d, the number of low bits of a distance, 4 to 6 |
| 2 | | bits, from the lowest bit of a byte up |

Numbers are read with their lowest bit first. The steps are:

- bit 0: one plain byte, as a number of 8 bits or as a code
- bit 1: a copy. First comes a code for the length with its further bits, then a code for the distance with its low bits

| Length code | Further bits | Bytes to copy |
|---|---|---|
| 0 to 7 | 0 | 2 to 9 |
| 8 | 1 | 10–11 |
| 9 | 2 | 12–15 |
| 10 | 3 | 16–23 |
| 11 | 4 | 24–39 |
| 12 | 5 | 40–71 |
| 13 | 6 | 72–135 |
| 14 | 7 | 136–263 |
| 15 | 8 | 264–518; the value for 519 ends the data |

The distance is code × 2^d + the next d bits + 1. If two bytes are copied, it is code × 4 + the next 2 bits + 1. The end mark has no distance. A distance of 1 means the last byte. A copy can go on into the bytes that it has just written.

*Codes.* Only the lengths of the codes are needed. Codes are given out from the shortest to the longest and within one length in the order of the values, beginning with 0. From one length to the next the number is doubled. In the file **all bits of a code are turned over** (0 for 1 and 1 for 0), and the highest bit comes first.

- Lengths, values 0 to 15: 3 2 3 3 4 4 4 5 5 5 5 6 6 6 7 7
- Distances, values 0 to 63: once 2, twice 4, four times 5, 15 times 6, 26 times 7, 16 times 8
- Plain bytes:

| Bytes from | Bits of the codes for 16 bytes |
|---|---|
| 0x00 | 11 12 12 12 12 12 12 12 12 8 7 12 12 7 12 12 |
| 0x10 | 12 12 12 12 12 12 12 12 12 12 13 12 12 12 12 12 |
| 0x20 | 4 10 8 12 10 12 10 8 7 7 8 9 7 6 7 8 |
| 0x30 | 7 6 7 7 7 7 8 7 7 8 8 12 11 7 9 11 |
| 0x40 | 12 6 7 6 6 5 7 8 8 6 11 9 6 7 6 6 |
| 0x50 | 7 11 6 6 6 7 9 8 9 9 11 8 11 9 12 8 |
| 0x60 | 12 5 6 6 6 5 6 6 6 5 11 7 5 6 5 5 |
| 0x70 | 6 10 5 5 5 5 8 7 8 8 10 11 11 12 12 12 |
| 0x80–0xAF | all 13 |
| 0xB0–0xDF | all 12 |
| 0xE0 | 13 12 13 13 13 12 13 13 13 12 13 13 13 13 12 13 |
| 0xF0 | 13 13 12 12 12 13 13 13 13 13 13 13 13 13 13 13 |

## Open questions and notes

- The tool has the codes as tables. That they follow the rule given above was checked with a script for all three tables.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Companions_of_Xanth>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
