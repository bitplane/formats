---
id: apple-ii-lo-res-hi-res-screen-dump
name: "Apple II lo-res / hi-res screen dump"
also_known_as: ["HGR"]
kinds: ["raster"]
extensions: ["hgr"]
mime_types: []
platforms: ["Apple II"]
developers: ["Apple"]
first_released: "1977"
date_basis: "sourced limit: the year the computer came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["a2HighRes"]
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Apple II lo-res / hi-res screen dump

A copy of the screen memory of an Apple II home computer, mostly in its high-resolution mode. Many drawing programs and games stored pictures this way.

## How to recognise it

There is no signature. Files are 8,184 to 8,192 bytes long. On the Apple II they have type `BIN` or `FOT`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Not packed | 1977 | About 8 KB | [CiderPress II](https://github.com/fadden/CiderPress2/blob/3134148daf0436b1197085fa4fe7f255beb2e9de/FileConv/Gfx/HiRes-notes.md) |
| Packed | not found | Packed with Apple's PackBytes; file type `FOT`, extra type 4000 | as above |
| LZ4FH | not found | A modern packed kind; extra type 8066 | as above |

## What opens it

| Program | What it does |
|---|---|
| CiderPress II (open source, C#) | reads the plain, PackBytes and LZ4FH kinds, in black and white or colour |
| RECOIL | reads plain files, in black and white |

No program was found that opens low-resolution screens as files.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CiderPress II: Hi-res notes](https://github.com/fadden/CiderPress2/blob/3134148daf0436b1197085fa4fe7f255beb2e9de/FileConv/Gfx/HiRes-notes.md)

- [Apple II File Type Note $08, extra types 0000 to 3FFF](https://prodos8.com/docs/technote/ftn/08/): Apple's note of 1988 on files of type `FOT`, with the byte that names the mode

## Samples

- [dexvert samples: a2HighRes](https://sembiance.com/fileFormatSamples/image/a2HighRes/)

## Original software

None recorded yet.

## Related formats

- [Apple II double hi-res screen dump](../a/apple-ii-double-hi-res-screen-dump.md): the later mode with twice the pixels

## Technical specification

From CiderPress II's notes. The picture is 280 × 192 pixels, 40 bytes per row, 7 pixels per byte with the leftmost in the lowest bit. Rows are not in order: groups of three rows, one from each third of the screen, share 128 bytes, 8 of which are not shown. Counting rows and squares from 0, row y begins at (y mod 8) × 1,024 + (y ÷ 8 mod 8) × 128 + (y ÷ 64) × 40, with whole divisions. PackBytes is described under [Apple Preferred](../a/apple-preferred.md).

The file has 8,192 bytes, or 8,184 or 8,188 if the unseen bytes at its end were left out. That saves a block on a DOS 3.x disk. In files of type `FOT` with an extra type below 4000, the byte at 120, in the first of the unseen gaps, says how to show the picture. The same byte is used for [double hi-res](../a/apple-ii-double-hi-res-screen-dump.md):

| Value | Picture |
|---|---|
| 0 or 4 | 280 × 192, black and white |
| 1 or 5 | 280 × 192, colour |
| 2 or 6 | 560 × 192, black and white (double hi-res) |
| 3 or 7 | 140 × 192, 16 colours (double hi-res) |

Values 4 to 7 are for a picture from the computer's second screen page.

There is no colour stored as such. Two set pixels side by side are white. Single ones look green or purple by their position, and the top bit of the byte changes that to orange or blue.

## Open questions and notes

- The low-resolution screen (40 × 48 blocks) is another part of the memory. No file format that holds it was found.

## Sources

- Date: <https://en.wikipedia.org/wiki/Apple_II_(original)>
- [recoil: `recoil.fu` line 8655](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L8655)
- [CiderPress II: Hi-res notes](https://github.com/fadden/CiderPress2/blob/3134148daf0436b1197085fa4fe7f255beb2e9de/FileConv/Gfx/HiRes-notes.md)
- [Apple II File Type Note $08, extra types 0000 to 3FFF](https://prodos8.com/docs/technote/ftn/08/)
