---
id: apple-ii-double-hi-res-screen-dump
name: "Apple II double hi-res screen dump"
also_known_as: ["DHR", "DHGR"]
kinds: ["raster"]
extensions: ["dhgr", "dhr"]
mime_types: []
platforms: ["Apple IIe"]
developers: ["Apple"]
first_released: "1983"
date_basis: "sourced limit: the year the computer came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["a2eDoubleHighRes"]
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Apple II double hi-res screen dump

A copy of the screen memory of an Apple IIe or later in its double high-resolution mode. Many drawing programs saved pictures this way.

## How to recognise it

There is no signature. Files are 16,384 bytes long. On the Apple II they have type `BIN` or `FOT`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Not packed | not found | 16 KB; file type `FOT`, extra type 0000 to 3FFF, or `BIN` | [CiderPress II](https://github.com/fadden/CiderPress2/blob/3134148daf0436b1197085fa4fe7f255beb2e9de/FileConv/Gfx/DoubleHiRes-notes.md) |
| Packed | not found | Packed with Apple's PackBytes; file type `FOT`, extra type 4001 | as above |

## What opens it

| Program | What it does |
|---|---|
| CiderPress II (open source, C#) | reads both kinds, in black and white or colour |
| RECOIL | reads plain 16,384-byte files, in black and white |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CiderPress II: Double hi-res notes](https://github.com/fadden/CiderPress2/blob/3134148daf0436b1197085fa4fe7f255beb2e9de/FileConv/Gfx/DoubleHiRes-notes.md)

- [Apple II File Type Note $08, extra types 0000 to 3FFF](https://prodos8.com/docs/technote/ftn/08/): Apple's note of 1988: the two halves and the byte at 120 that names the mode

## Samples

- [dexvert samples: a2eDoubleHighRes](https://sembiance.com/fileFormatSamples/image/a2eDoubleHighRes/)

## Original software

None recorded yet.

## Related formats

- [Apple II lo-res / hi-res screen dump](../a/apple-ii-lo-res-hi-res-screen-dump.md): the older mode with the same order of lines
- [DHR](../d/dhr-double-hi-res-raster.md): whole screens and sprites with a short header and the rows in order

## Technical specification

From CiderPress II's notes. The first 8 KB come from the computer's extra memory and the second 8 KB from its main memory. Bytes from the two halves alternate across the screen, and seven bits of each byte are used. The picture can be seen as 560 × 192 pixels in black and white, or as 140 × 192 pixels in 16 colours.

The rows are not in order. Counting rows and squares from 0, row y begins at (y mod 8) × 1,024 + (y ÷ 8 mod 8) × 128 + (y ÷ 64) × 40, with whole divisions. That place is the same in both halves. Of the 80 bytes of a row, numbered from 0, byte b is byte b ÷ 2 of the row in the first half if b is even, and in the second half if b is odd. The lowest bit is the leftmost pixel, and the top bit is not used. PackBytes is described under [Apple Preferred](../a/apple-preferred.md).

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Apple_IIe>
- [recoil: `recoil.fu` line 8672](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L8672)
- [CiderPress II: Double hi-res notes](https://github.com/fadden/CiderPress2/blob/3134148daf0436b1197085fa4fe7f255beb2e9de/FileConv/Gfx/DoubleHiRes-notes.md)
- [Apple II File Type Note $08, extra types 0000 to 3FFF](https://prodos8.com/docs/technote/ftn/08/)
