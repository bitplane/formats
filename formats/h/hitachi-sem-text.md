---
id: hitachi-sem-text
name: "Hitachi SEM image text file"
also_known_as: ["Hitachi S-3700 and S-4800 SEM data"]
kinds: ["scientific or geospatial"]
extensions: ["txt"]
mime_types: []
platforms: []
developers: []
first_released: "<=2011"
date_basis: "sourced limit: Gwyddion's news list, which says when the reader was added"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "documentation"]
---

# Hitachi SEM image text file

A small text file that an electron microscope by Hitachi writes next to each picture. The picture itself is an ordinary BMP, TIFF or JPEG file; the text says how large the pixels are and how the picture was taken.

## How to recognise it

The first line is `[SemImageFile]`. The extension is `.txt`, and a picture lies beside it.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads the text and the picture that it names. Its list names the microscopes S-3700 and S-4800 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [hitachi-sem.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/hitachi-sem.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

Not found. archive.org has nothing, and the maker's own site refuses automatic readers (on 28 December 2026).

## Related formats

- [TIFF](../t/tiff.md), [BMP](../b/bmp.md), [JPEG](../j/jpeg.md): the pictures

## Technical specification

From Gwyddion's source. No second reader was found.

Lines of the form `name=value`, ended by CR and LF. The reader uses:

| Name | Contents |
|---|---|
| `ImageName` | file name of the picture. Its case can differ from the real name |
| `DataSize` | width and height, such as `1280x960` |
| `PixelSize` | size of a pixel in nanometres |
| `SampleName`, `SerialNumber` | notes |

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS)
- [hitachi-sem.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/hitachi-sem.c)
