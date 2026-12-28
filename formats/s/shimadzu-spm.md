---
id: shimadzu-spm
name: "Shimadzu SPM"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["sph", "spp", "001", "txt"]
mime_types: []
platforms: []
developers: ["Shimadzu"]
first_released: "<=2007"
date_basis: "sourced limit: the copyright year in Gwyddion's reader"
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

# Shimadzu SPM

Scans from the scanning probe microscopes of Shimadzu. A file has a long text header and one picture. There is a binary kind and a text kind.

## How to recognise it

The file starts with `Shimadzu SPM File Format Version `. In the text kind, a line with `ASCII:` comes before that.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [shimadzu.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/shimadzu.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

Not found. Archive.org has only other programs by Shimadzu, the [American site](https://www.ssi.shimadzu.com/products/surface-analysis/index.html) offers no download, and neither did a web search.

## Related formats

None known.

## Technical specification

From Gwyddion's source. No second reader was found.

The header of the binary kind has 32,768 bytes. It is text with lines `name: value`, in sections.

| Section | Name | Meaning |
|---|---|---|
| `SCANNING PARAMS` | `PixelsX`, `PixelsY` | width and height |
| | `SizeX`, `SizeY` | size of the area, with the unit |
| | `OffsetX`, `OffsetY`, `OffsetZ` | position |
| | `PixelsZ`, `SizeZ` | number of steps in z and what they span |
| `UNIT` | `Unit`, `Conv` | another unit for the values, and the factor to get there |

One step in z is `SizeZ` / `PixelsZ`. If the name `DataType` has the value `short`, the points are unsigned 16-bit numbers. Otherwise they are 32-bit floats. Both have the low byte first. The bottom row comes first.

In the text kind the values follow as text, with commas or semicolons between them.

## Open questions and notes

None recorded yet.

## Sources

- Date: [shimadzu.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/shimadzu.c)
