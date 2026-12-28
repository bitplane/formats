---
id: benyuan-csm
name: "Benyuan CSM"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["csm"]
mime_types: []
platforms: []
developers: ["Benyuan"]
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

# Benyuan CSM

Pictures from the scanning probe microscopes of Benyuan. The file looks like a [BMP](../b/bmp.md) picture with 24 bits, but the three bytes of a pixel are not its colour. Two of them hold the height.

## How to recognise it

The file starts with `BM` like a BMP file. After the end of the BMP data comes a text with `Version = CSPM`. The extension is `.csm`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [csmfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/csmfile.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for the maker. Its [site](http://www.spm.com.cn/) and a [copy of 2010](https://web.archive.org/web/20100211192121/http://www.spm.com.cn:80/) have brochures but no program on the front page.

## Related formats

- [BMP](../b/bmp.md): the outer form of the file
- [EM4SYS NX II](../e/em4sys-nx-ii.md): other microscope files that start as a BMP picture

## Technical specification

From Gwyddion's source. No second reader was found.

The BMP header takes 54 bytes. The pixels follow, 3 bytes each, bottom row first. Rows are not padded to a multiple of 4 bytes, so the length of the BMP part is 3 × width × height + 54. The value of a pixel is its first byte plus 256 times its second byte.

The text at the end has lines of the form `key = value`:

| Key | Contents |
|---|---|
| `ScanSize` | size of the area in nm |
| `HeightScale` | height for the largest value, with a unit |
| `StartHeightScale` | height for the value 0 |
| `MaxValue` | the largest value, 65535 if the key is missing |
| `sTitle` | title |

The height is value × (`HeightScale` - `StartHeightScale`) / `MaxValue` + `StartHeightScale`.

## Open questions and notes

The text also gives the width and height in pixels, but Gwyddion's authors found that they can be wrong. The BMP header is right.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS), version 2.25 (2011)
- [Gwyddion's list of formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [csmfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/csmfile.c)
