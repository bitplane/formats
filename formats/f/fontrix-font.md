---
id: fontrix-font
name: "Fontrix font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["Apple II"]
developers: ["Data Transforms"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fontrixFontSet"]
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Fontrix font

Pixel fonts for Fontrix, a program by Data Transforms that made large pictures and pages on the Apple II. Sets of ten fonts were sold as "Fontpaks".

## How to recognise it

The bytes `90 F7 B2` at offset 24. When the font editor has changed a font, they are `6F 08 4D`. File names usually begin with `SET.`; the Apple's auxiliary type is `$6400`.

## Versions and variants

TrID knows a "Fontrix Font Set" with the extension `.set`, made from 12 files. Its first byte is `10`, so it may be the version for the PC. This was not checked.

## What opens it

| Program | What it does |
|---|---|
| [CiderPress II](https://github.com/fadden/CiderPress2) (open source, C#) | reads the Apple II fonts |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CiderPress II: Fontrix Fonts](https://github.com/fadden/CiderPress2/blob/5a7b831873e3ea4583e749d1d5bf771ac6413bdf/FileConv/Gfx/Fontrix-notes.md), after work by Mark Long

## Samples

None found yet.

## Original software

- [Fontrix 1.0](https://archive.org/details/341_Fontrix_1.0): disk image, 143,360 bytes
- [Fontrix 1.5](https://archive.org/details/337_Fontrix_1.5): disk image, 143,360 bytes
- [Font Pak 4](https://archive.org/details/a2_Fontrix_Font_Pak_04_1983_Data_Transforms): 1983, one of the sets of fonts sold for the program; others are on archive.org under the same name

## Related formats

None known.

## Technical specification

The low byte comes first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | not known, usually 2 |
| 1 | 15 | name, filled up with spaces |
| 16 | 1 | number of characters, 1 to 94 |
| 17 | 1 | code of the first character |
| 18 | 1 | 1 if the characters have different widths |
| 19 | 1 | width |
| 20 | 1 | height |
| 22 | 2 | size of the file |
| 24 | 3 | `90 F7 B2` |
| 32 | 192 | positions of the pictures of characters 32 to 127 |
| 384 | – | the pictures |

A picture has one bit for each pixel, row by row, with the leftmost pixel in the lowest bit. Its width in bytes is the distance to the next character divided by the height. A character can be up to 32 × 32 pixels.

## Open questions and notes

None recorded yet.

## Sources

- <https://github.com/fadden/CiderPress2/blob/5a7b831873e3ea4583e749d1d5bf771ac6413bdf/FileConv/Gfx/Fontrix-notes.md>
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Fontrix Font Set`
- Date: no source
