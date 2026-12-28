---
id: dreamgrafix
name: "DreamGrafix picture (Apple IIGS)"
also_known_as: ["DreamGrafix Super Hi-Res image"]
kinds: ["raster"]
extensions: ["pnt", "pic"]
mime_types: []
platforms: ["Apple IIGS"]
developers: ["Jason Andersen", "Steve Chiang"]
first_released: "<=1991"
date_basis: "sourced limit: the date of the oldest description"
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

# DreamGrafix picture (Apple IIGS)

The pictures of DreamGrafix, a paint program for the Apple IIGS. They fill the screen of 320 by 200 pixels with up to 256 colours, or with 3,200: 16 on every line.

## How to recognise it

The last 11 bytes are a byte of 10 and the text `DreamWorld`. The file types on the Apple are `PNT` (C0 hex) with extra type 8005 for packed and `PIC` (C1 hex) with extra type 8003 for plain pictures.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| 256 colours | 16 palettes of 16 colours; each line picks one | [CiderPress II: Super Hi-Res notes](https://ciderpress2.com/formatdoc/SuperHiRes-notes.html) |
| 3,200 colours | a palette for each line | the same |
| packed (`PNT`, 8005) | LZW | the same |
| plain (`PIC`, 8003) | not packed; the notes say it doesn't seem to have been used | the same |

## What opens it

| Program | What it does |
|---|---|
| [CiderPress II](https://github.com/fadden/CiderPress2) | shows and exports the pictures |
| [CiderPress](https://github.com/fadden/ciderpress) | the same, the older version for Windows |
| [retro-image](https://github.com/emoon/retro-image/blob/b6fa515f35c55508a1593f64953b8b8807c6d462/crates/retro-image/src/platform/apple/dreamgrafix.rs) | reads both kinds of colours |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CiderPress II: Super Hi-Res notes](https://ciderpress2.com/formatdoc/SuperHiRes-notes.html): this and the other formats of the same screen
- [CiderPress II: SuperHiRes_DreamGrafix.cs](https://github.com/fadden/CiderPress2/blob/3134148daf0436b1197085fa4fe7f255beb2e9de/FileConv/Gfx/SuperHiRes_DreamGrafix.cs): the reader
- [CiderPress: DreamGrafix.cpp](https://github.com/fadden/ciderpress/blob/8f9ebfdc2e925e1ccea3e20614d81459c4491cb6/reformat/DreamGrafix.cpp): the older reader; the unpacker was made from code of Jason Andersen, one of the authors of DreamGrafix

## Samples

None recorded yet.

## Original software

- [DreamGrafix 1.06](https://archive.org/details/wozaday_DreamGrafix_IIgs), DreamWorld Software, 1992, for the Apple IIGS
- [DreamGrafix manual](https://archive.org/details/DreamGrafix-Manual), the manual

## Related formats

- [Apple IIGS 3200-colour (3201 / SH3)](../a/apple-iigs-3200-colour.md): the other formats with 3,200 colours
- [Apple IIGS super hi-res screen dump](../a/apple-iigs-super-hi-res-screen-dump.md): the plain screen, with the form of the line bytes and palettes

## Technical specification

The file ends with 17 bytes that are never packed. Numbers have the low byte first.

| Offset from the end | Size | Content |
|---|---|---|
| 17 | 2 | 0 for 256 colours, 1 for 3,200 |
| 15 | 2 | height, 200 |
| 13 | 2 | width, 320 |
| 11 | 1 | 10, the length of the text |
| 10 | 10 | `DreamWorld` |

Everything before them unpacks to one of these:

| Colours | Size | Parts |
|---|---|---|
| 256 | 33,280 | 32,000 bytes of pixels, 256 line bytes, 512 bytes with 16 palettes, 512 not used |
| 3,200 | 38,912 | 32,000 bytes of pixels, 6,400 bytes with 200 palettes, 512 not used |

A line has 160 bytes with two pixels each, the high half on the left. A colour has two bytes, low first, with four bits each for red, green and blue. In the 256-colour kind a palette has its colours in order. In the 3,200-colour kind the 16 colours of each line are stored backwards, colour 15 first, as in the Brooks format.

**LZW:** codes have 9 to 12 bits and are read from the lowest bit of each byte on. Code 256 empties the table, 257 ends the data, and 258 is the first free code. The first code after an emptying is written out as a byte. After that each code adds an entry: the last string and the first byte of the new one. A code that is just the next free one stands for the last string and its own first byte. Codes get one bit longer when the next free code reaches 512, 1,024 and 2,048. At 12 bits they stay so, and nothing is added to a full table.

## Open questions and notes

The reader in retro-image was written after that of CiderPress II, so it is no independent check.

## Sources

- Date and names: [a note to testers of DreamGrafix](http://www.textfiles.com/apple/DOCUMENTATION/dg.important) of January 1991, before the first release
- [CiderPress II: Super Hi-Res notes](https://ciderpress2.com/formatdoc/SuperHiRes-notes.html)
- [CiderPress II: SuperHiRes_DreamGrafix.cs](https://github.com/fadden/CiderPress2/blob/3134148daf0436b1197085fa4fe7f255beb2e9de/FileConv/Gfx/SuperHiRes_DreamGrafix.cs)
- [CiderPress: DreamGrafix.cpp](https://github.com/fadden/ciderpress/blob/8f9ebfdc2e925e1ccea3e20614d81459c4491cb6/reformat/DreamGrafix.cpp)
