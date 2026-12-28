---
id: dme-mif
name: "DME MIF"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["mif"]
mime_types: []
platforms: []
developers: ["Danish Micro Engineering"]
first_released: "<=2010"
date_basis: "sourced limit: the year of the copyright in Gwyddion's reader"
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

# DME MIF

Collections of pictures from the scanning probe microscopes of DME (Danish Micro Engineering). One file can hold up to 512 pictures and curves.

## How to recognise it

The file starts with `MIF` and the byte 01. The extension is `.mif`.

## Versions and variants

The file has a version number. Gwyddion reads only version 1.7.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads heights from files of version 1.7 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [miffile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/miffile.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for the name of the maker. The [maker's site](https://www.dme-spm.com/) offers no such program now. Its [copy of 2008](https://web.archive.org/web/20080509163744/http://www.dme-spm.com/freeware.html) offers only a calculator, the DME Calculator, that was part of the package for controlling the instruments.

## Related formats

- [DME GDEF](../d/dme-gdef.md): another format of the same maker

## Technical specification

From Gwyddion's source, which says that parts of it are guessed. No second reader was found. Numbers are little-endian, apart from the two versions.

**Header**, 491 bytes: `MIF`, the byte 01, the version of the software and of the file (16 bits each, big-endian), the time in 19 characters, a comment of 255 characters, the number of pictures (16 bits), the position and length of the index (32 bits each) and unused bytes.

**Index**: 512 entries, each with a position (32 bits), a length (32 bits) and a type (byte).

**Picture**: a header of 834 bytes with these parts:

| Part | Contents |
|---|---|
| texts | time (19 characters), title (20) and comment (255) |
| scan | width and height in pixels (32 bits each), size of the area, offset and direction (64-bit floating point), speed, pause, gain and filters |
| settings | factors from numbers to metres, for x, y and z, the kind of signal, the scan head, and a byte that says whether z was corrected |
| the rest | current, voltage, force, points of curves, unit |

Then come the positions and lengths of the data, among them the raster, a preview and the picture. The picture holds signed 16-bit numbers, bottom row first, and after them a 16-bit number n for each row. A row is multiplied by 2^(n-13).

The height is value × z factor / 65536 × 15 µm, or 20 µm if z was corrected. A user of Gwyddion got the last rule from the maker.

## Open questions and notes

The header of a picture gives its own length as 714 bytes, but it is really 834.

## Sources

- Date: [miffile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/miffile.c)
- [Gwyddion's list of formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)
