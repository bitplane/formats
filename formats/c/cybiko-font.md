---
id: cybiko-font
name: "Cybiko font"
also_known_as: ["CyFont"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["cyf", "fnt", "fntz", "fnty"]
mime_types: []
platforms: ["Cybiko"]
developers: ["Cybiko"]
first_released: ">=2000"
date_basis: "sourced limit: the year of the device"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Cybiko font

Fonts of the Cybiko, a pocket computer with radio, made for teenagers. Each letter has a small picture of its own size.

## How to recognise it

The first byte is `01`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Bits'N'Picas](https://github.com/kreativekorp/bitsnpicas/blob/21622abd6d6f4617cec528fd8a8126180219c325/main/java/BitsNPicas/src/com/kreative/bitsnpicas/importer/CybikoBitmapFontImporter.java) (Java) | reads and writes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bits'N'Picas: `CybikoBitmapFontImporter.java`](https://github.com/kreativekorp/bitsnpicas/blob/21622abd6d6f4617cec528fd8a8126180219c325/main/java/BitsNPicas/src/com/kreative/bitsnpicas/importer/CybikoBitmapFontImporter.java), source of a reader

## Samples

- [Files for the Cybiko](https://archive.org/details/cybiko-files): `Classic/apps/b2cv5/fonts/font3x5.fnt` of 14 January 2001, `font4x6.fnt` and `font5x7.fnt` (not opened)

## Original software

- [Files for the Cybiko](https://archive.org/details/cybiko-files), a collection with the maker's kits for programmers, such as `Cybiko_SDK_2010_Std.exe` and `cybiko_sdk_2112_std.exe` in the folder `Classic/windows`, for Windows
- [Programs from the FTP site](https://archive.org/details/cybiko), installers and programs for the Cybiko and the Cybiko Xtreme
- [Cybiko Game CD, volume 1](https://archive.org/details/CybikoGAMECDVolume1), 2001

None of them was opened for this page.

## Related formats

- [Mi Band 2 font (HMZK)](../m/mi-band-2-font.md): a font of another small device

## Technical specification

From the source of Bits'N'Picas. All numbers are single bytes.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | 1 |
| 1 | 1 | number of characters. The first is 32, the space |
| 2 | 1 | largest width |
| 3 | 1 | largest height |
| 4 | | characters |

**A character:** empty columns to its left, empty rows above it, width, height, and the picture. Rows go from the top, each filled up to whole bytes. The highest bit is the left pixel.

The codes are those of Windows 1252, but from 127 to 133 there are other signs, such as a heart and the logo of the maker.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: Cybiko](https://en.wikipedia.org/wiki/Cybiko)
- [Bits'N'Picas: `CybikoBitmapFontImporter.java`](https://github.com/kreativekorp/bitsnpicas/blob/21622abd6d6f4617cec528fd8a8126180219c325/main/java/BitsNPicas/src/com/kreative/bitsnpicas/importer/CybikoBitmapFontImporter.java)
