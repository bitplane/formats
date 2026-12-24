---
id: sexonix-pic
name: "SeXoniX PIC"
also_known_as: ["PIC", "DaisyField pictures"]
kinds: ["raster"]
extensions: ["pic"]
mime_types: []
platforms: ["DOS"]
developers: ["DaisyField Software Development Group"]
first_released: "<=1994"
date_basis: "sourced limit: the year of the game"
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

# SeXoniX PIC

The file with the pictures of SeXoniX, a DOS game for adults from 1994. `SEXONIX.PIC` holds full screens of 320 × 200 with 256 colours, one after another. Every byte is scrambled with a fixed value.

## How to recognise it

The size is a multiple of 64,768 bytes. There is no signature, but the first 768 bytes are all between 40 and 7F (hex). Many other programs use the ending `.pic`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Engie File Converter](https://github.com/Nyerguds/EngieFileConverter) | reads and writes |

The ModdingWiki also names a SeXoniX DEMO image converter for Windows.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki: PIC Format (SeXoniX)](https://moddingwiki.shikadi.net/wiki/PIC_Format_%28SeXoniX%29)
- Source: Engie File Converter's [`FileFramesDfPic.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/Xtra/FileFramesDfPic.cs)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

There is no header. The file is a list of blocks of 64,768 bytes, one for each picture:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 768 | palette: 256 colours, a byte each for red, green and blue, 0 to 63 |
| 768 | 64,000 | pixels, one byte each, row by row from the top |

Every byte of the file, palette and pixels, has to be combined with 55 (hex) by exclusive or. There is no packing.

## Open questions and notes

- The wiki page and the converter are by the same person.

## Sources

- [ModdingWiki: PIC Format (SeXoniX)](https://moddingwiki.shikadi.net/wiki/PIC_Format_%28SeXoniX%29) (year and maker)
- [`FileFramesDfPic.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/Xtra/FileFramesDfPic.cs)
