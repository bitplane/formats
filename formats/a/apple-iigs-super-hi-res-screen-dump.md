---
id: apple-iigs-super-hi-res-screen-dump
name: "Apple IIGS super hi-res screen dump"
also_known_as: ["SHR"]
kinds: ["raster"]
extensions: ["shr", "pic", "pnt"]
mime_types: []
platforms: ["Apple IIGS"]
developers: ["Apple"]
first_released: "1986"
date_basis: "sourced limit: the year the computer came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["a2gsSHStar", "a2gs320x"]
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Apple IIGS super hi-res screen dump

A copy of the screen memory of an Apple IIGS in its super high-resolution mode. Many programs for it saved pictures this way.

## How to recognise it

There is no signature. The plain kind is 32,768 bytes long. On the Apple IIGS the file type is `PIC` (C1) or, when packed, `PNT` (C0).

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Plain screen | 1986 | 32 KB copy of the memory; type `PIC`, extra type 0000 | [CiderPress II](https://github.com/fadden/CiderPress2/blob/3134148daf0436b1197085fa4fe7f255beb2e9de/FileConv/Gfx/SuperHiRes-notes.md) |
| Packed screen | not found | The same, packed with Apple's PackBytes; type `PNT`, extra type 0001 | as above |
| [3200 colours](../a/apple-iigs-3200-colour.md) | not found | A new set of colours for every line; type `PIC`, extra type 0002 | as above |
| [Apple Preferred](../a/apple-preferred.md) | not found | A format made of blocks; type `PNT`, extra type 0002 | as above |

## What opens it

| Program | What it does |
|---|---|
| CiderPress II (open source, C#) | reads every kind in the table |
| RECOIL | reads plain and packed screens and the other two kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CiderPress II: Super hi-res notes](https://github.com/fadden/CiderPress2/blob/3134148daf0436b1197085fa4fe7f255beb2e9de/FileConv/Gfx/SuperHiRes-notes.md)

## Samples

- [dexvert samples: a2gsSHStar](https://sembiance.com/fileFormatSamples/image/a2gsSHStar/)
- [dexvert samples: a2gs320x](https://sembiance.com/fileFormatSamples/image/a2gs320x/)

## Original software

None recorded yet.

## Related formats

- [Apple IIGS 3200-colour](../a/apple-iigs-3200-colour.md) and [Apple Preferred](../a/apple-preferred.md): other formats for the same screen
- [Paintworks animation](../p/paintworks-animation.md): starts with such a screen

## Technical specification

From CiderPress II's notes.

| Offset | Size | Content |
|---|---|---|
| 0 | 32,000 | pixels, 160 bytes per row, 200 rows |
| 32,000 | 200 | one byte per row: bit 7 for 640 pixels instead of 320, bits 0 to 3 for the set of colours |
| 32,200 | 56 | not used |
| 32,256 | 512 | 16 sets of 16 colours, 2 bytes each, as 0RGB with 4 bits per part |

A row has 320 pixels of 4 bits or 640 of 2 bits, the leftmost in the highest bits. PackBytes is described under [Apple Preferred](../a/apple-preferred.md). In 640 mode the position of the pixel also decides which 4 of the 16 colours it can have. Bit 5 of the row byte turns on a fill mode, in which colour 0 repeats the last colour.

## Open questions and notes

- The survey listed `.sh3`, `.3200` and `.3201` here. They belong to [Apple IIGS 3200-colour](../a/apple-iigs-3200-colour.md).

## Sources

- Date: <https://en.wikipedia.org/wiki/Apple_IIGS>
- [recoil: `recoil.fu` line 8721](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L8721)
- [CiderPress II: Super hi-res notes](https://github.com/fadden/CiderPress2/blob/3134148daf0436b1197085fa4fe7f255beb2e9de/FileConv/Gfx/SuperHiRes-notes.md)
