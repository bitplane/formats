---
id: os2-gpi-font
name: "OS/2 bitmap font"
also_known_as: ["GPI font", "OS/2 PM font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt", "fon", "dll"]
mime_types: []
platforms: ["OS/2"]
developers: ["IBM", "Microsoft"]
first_released: ""
date_basis: "no source"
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

# OS/2 bitmap font

Dot fonts for Presentation Manager, the graphic desktop of OS/2. They are kept inside program libraries, mostly with the ending `.fon` or `.dll`. A bare font has the ending `.fnt`.

## How to recognise it

`FE FF FF FF`, and at offset 8 `OS/2 FONT`

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/microsoft/os2/gpifont.py) (Python) | reads bare fonts and those in libraries |
| [OS/2 GPI font tools](https://github.com/altsan/os2-gpi-font-tools) (C) | the tools that monobit's reader was made from |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [monobit: `gpifont.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/microsoft/os2/gpifont.py), source of a reader, with the meaning of all fields

## Samples

None recorded yet.

## Original software

- [Microsoft OS/2 SDK 1.05](https://archive.org/details/ms-os2-sdk-1.05): development kit
- [Microsoft OS/2 SDK 2.00](https://archive.org/details/msos2-200-sdk) (1990): development kit
- [OS/2 Warp Toolkit](https://archive.org/details/theos2warptoolkitforsoftwaredevelopers) (IBM, 1996): development kit

Whether the oldest of them already has such fonts wasn't looked at.

## Related formats

- [mkwinfont font description](../m/mkwinfont-fd.md): a text form of fonts for Windows

## Technical specification

From the source of monobit. Numbers have the low byte first. The file is a row of records. Each begins with a number for its kind and its length, 4 bytes each.

| Kind | What it holds |
|---|---|
| `FFFFFFFE` hex | start: `OS/2 FONT` or `OS/2 FONT 2` in 12 bytes |
| 1 | measures and names |
| 2 | letters |
| 3 | pairs of letters with their own distance, if there are any |
| 4 | more measures (PANOSE), if there are any |
| `FFFFFFFF` hex | end |

**Measures**, counted from the start of the record: family name at 8 and face name at 40, 32 bytes each. Then numbers of 2 bytes, among them the code page at 74, height above the baseline at 80 and below it at 82, first character at 114, last character as a distance from the first at 116, and size in points × 10 at 122.

**Letters**

| Offset | Size | Meaning |
|---|---|---|
| 8 | 2 | kind of font: 47 hex if all letters have the same width, else 42 hex |
| 10 | 2 | kind of entries: 81 hex or B8 hex |
| 12 | 2 | length of an entry |
| 14 | 2 | width, for letters of the same width |
| 16 | 2 | height in rows |
| 18 | 8 | step and spaces |
| 26 | 2 | rows from the top to the baseline |
| 28 | | entries |

An entry for kind 81 has the place of the picture in the file, 4 bytes, and its width in pixels, 2 bytes. An entry for kind B8 has the place and three widths of 2 bytes: space before the letter, the letter, space after it.

**Pictures** are not stored in rows. First come all rows of the first 8 columns, one byte each, then the next 8 columns. The highest bit is the left pixel.

## Open questions and notes

- The layout of the pairs is not certain. monobit notes that IBM's description and its program headers do not agree.

## Sources

- Date: no source
- [monobit: `gpifont.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/microsoft/os2/gpifont.py)
