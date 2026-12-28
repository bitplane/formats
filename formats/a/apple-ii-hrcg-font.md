---
id: apple-ii-hrcg-font
name: "Apple II character set (HRCG)"
also_known_as: ["High-Resolution Character Generator", "DOS Toolkit character set"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["set"]
mime_types: []
platforms: ["Apple II"]
developers: ["Apple"]
first_released: "1980"
date_basis: "sourced: the year of the DOS Tool Kit"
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

# Apple II character set (HRCG)

Letters for the graphics screen of the Apple II, for the High-Resolution Character Generator. This program drew text there with letters loaded from such files.

## How to recognise it

No mark. The file has 768 bytes of data, and its name often ends in `.SET`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Bits'N'Picas](https://github.com/kreativekorp/bitsnpicas/blob/21622abd6d6f4617cec528fd8a8126180219c325/main/java/BitsNPicas/src/com/kreative/bitsnpicas/importer/HRCGBitmapFontImporter.java) (Java) | reads and writes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bits'N'Picas: `HRCGBitmapFontImporter.java`](https://github.com/kreativekorp/bitsnpicas/blob/21622abd6d6f4617cec528fd8a8126180219c325/main/java/BitsNPicas/src/com/kreative/bitsnpicas/importer/HRCGBitmapFontImporter.java), source of a reader

## Samples

On the disk of the DOS Tool Kit: `MAX.SET`, `FROGS1.SET` and `FROGS2.SET`. The [item](https://archive.org/details/a2_DOS_Tool_Kit_v1.0_1980_Apple) shows the list of files.

## Original software

- [DOS Tool Kit 1.0](https://archive.org/details/a2_DOS_Tool_Kit_v1.0_1980_Apple), Apple, 1980, Apple II, disk image. It holds the character generator as `HRCG`

## Related formats

- [MouseGraphics ToolKit font](../m/mgtk-font.md): Apple's later font for windows and menus

## Technical specification

From the source of Bits'N'Picas.

- 96 characters, from the space (32) on, 8 bytes each.
- A byte is a row, from the top.
- The seven lower bits are pixels, and the lowest bit is the left one.
- If the highest bit is set, the row moves half a pixel to the right.

## Open questions and notes

None recorded yet.

## Sources

- Date: [DOS Tool Kit 1.0](https://archive.org/details/a2_DOS_Tool_Kit_v1.0_1980_Apple)
- [Bits'N'Picas: `HRCGBitmapFontImporter.java`](https://github.com/kreativekorp/bitsnpicas/blob/21622abd6d6f4617cec528fd8a8126180219c325/main/java/BitsNPicas/src/com/kreative/bitsnpicas/importer/HRCGBitmapFontImporter.java)
- Developer: [DOS Tool Kit 1.0](https://archive.org/details/a2_DOS_Tool_Kit_v1.0_1980_Apple)
