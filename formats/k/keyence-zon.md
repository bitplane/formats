---
id: keyence-zon
name: "Keyence ZON"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["zon"]
mime_types: []
platforms: []
developers: ["Keyence"]
first_released: "<=2023"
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

# Keyence ZON

Height measurements from microscopes by Keyence. The file is a small picture with a ZIP archive after it. The archive holds settings as XML and the measured values as plain numbers.

## How to recognise it

The first three bytes are `KPK`, and `BM` follows at offset 8. The extension is `.zon`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |
| [surfalize](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/surfalize/file/zon.py) | reads |
| [SurfaceTopography](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/ZON.py) | reads. Part of its code was written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [zonfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/zonfile.c), Gwyddion's reader, in a copy of its source on GitHub
- [zon.py](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/surfalize/file/zon.py), the reader of surfalize

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched for software by Keyence, and a web search found only the maker's programs for the VK microscopes.

## Related formats

- [Keyence VK](../k/keyence-vk.md): the format of the laser microscopes
- [BMP](../b/bmp.md): the small picture

## Technical specification

From the first two readers above. Numbers are little-endian.

1. 8 bytes: `KPK` and some more
2. a BMP file with a small picture. Its own header gives its size
3. a ZIP archive. surfalize looks up to 1024 bytes further if it does not start right there

Files in the archive can be packed once more with Zstandard; they then begin with `28 B5 2F FD`.

**Settings** are XML files. Two values are needed: `Calibration/XYCalibration/MeterPerPixel` and `Calibration/ZCalibration/MeterPerUnit`.

**Pictures** are files with a header of 16 bytes: width, height, bytes per pixel and bytes per row, 4 bytes each. The rows follow. They can be longer than the pixels need.

| Bytes per pixel | Contents |
|---|---|
| 4 | heights, 32-bit signed whole numbers. Times `MeterPerUnit` they give metres |
| 1 | mask. Points that are not 0 have no height |
| 3 | colour photo, 8 bits per colour |

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS)
- [zonfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/zonfile.c)
- [zon.py](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/surfalize/file/zon.py)
