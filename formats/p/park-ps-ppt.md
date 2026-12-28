---
id: park-ps-ppt
name: "PS-PPT"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["ps-ppt"]
mime_types: []
platforms: []
developers: ["Park Systems"]
first_released: "<=2021"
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

# PS-PPT

Force curves measured at every point of an area with an atomic force microscope of Park Systems. Such a file is a picture with a curve behind each pixel.

## How to recognise it

The file begins with `PS-PPT/v1` and a line feed.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [psppt.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/psppt.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org gave nothing. The web archive's list for parkafm.com has no program, and the list for psia.co.kr could not be read. The maker's live site, [parksystems.com](https://www.parksystems.com/), offers no download on its front page.

## Related formats

- [Park Systems TIFF](../p/park-systems-tiff.md): the scans of the same maker

## Technical specification

From Gwyddion's source. No second reader was found. Numbers are big-endian.

| Size | Contents |
|---|---|
| 10 | `PS-PPT/v1` and a line feed |
| 1 | not used |
| 3 | number of blocks |
| 12 | not used |
| 8 for each block | kind, 1 byte; not used, 3 bytes; place in the file, 4 bytes |

A block ends where the next one starts. Each block is a JSON text:

| Kind | Name in the text | Contents |
|---|---|---|
| 0 | `scan.start` | `geometry` with `pixelWidth` and `pixelHeight` (points), `width` and `height` (micrometres) and `direction` |
| 1 | `scan.stop` | the end of the scan |
| 16 | `ppt.param` | settings |
| 17 | `ppt.rtfd` | the curves of one point |

A block with curves has `info`, with the place of the point (`index`, with `fast` for the column and `slow` for the row) and a list of channels, each with a name and a unit. The list `numbers` has one text for each channel. It is Base64, and unpacks to 32-bit floats with the low byte first.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS)
- [psppt.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/psppt.c)
