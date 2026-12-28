---
id: olympus-lext
name: "Olympus LEXT"
also_known_as: ["LEXT OLS4000"]
kinds: ["scientific or geospatial"]
extensions: ["lext"]
mime_types: []
platforms: []
developers: ["Olympus"]
first_released: "<=2010"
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

# Olympus LEXT

Measurements from the laser microscopes of the Olympus LEXT series, model 4000 and later. It is a TIFF file with several pictures: heights, brightness, a colour photo and a small view.

## How to recognise it

A TIFF file whose image description is XML with the top element `TiffTagDescData`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |
| [surfalize](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/surfalize/file/lext.py) | reads |
| [SurfaceTopography](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/LEXT.py) | reads. Part of its code was written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [lextfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/lextfile.c), Gwyddion's reader, in a copy of its source on GitHub
- [lext.py](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/surfalize/file/lext.py), the reader of surfalize
- [Installation manual for the LEXT OLS4100 software 3.1.8](https://wiki.nanofab.ucsb.edu/w/images/0/01/LEXT_OLS4100_InstallManual_Ver.3.1.8_offline.pdf), at the University of California, Santa Barbara. It was not opened for this page

## Samples

None recorded yet.

## Original software

Not found. A search of the titles on archive.org gave nothing. The maker's pages on olympus-ims.com and evidentscientific.com could not be read.

## Related formats

- [Olympus LEXT OLS3000](../o/olympus-lext-ols.md): the format of the earlier model 3000
- [TIFF](../t/tiff.md): the container

## Technical specification

From the two readers above.

Each picture of the TIFF file has its name in its own image description: `COLOR`, `THUMBNAIL`, `INTENSITY`, `HEIGHT` or `INVALID`. The first picture has the XML there instead of a name. Gwyddion guesses what it is:

| Picture | Meaning |
|---|---|
| 128 × 128, RGB | small view |
| another size, RGB | colour photo |
| 16 bits | brightness or height |
| 1 bit | mask of the points without a height |

The XML has a part for each kind, such as `HeightInfo`, with the values `HeightDataPerPixelX`, `HeightDataPerPixelY` and `HeightDataPerPixelZ`. They are the size of a pixel, and the height of one step, in picometres (10⁻¹² m).

More XML is in the Exif part of the file, in tag 41995. The readers look there for `MakerCalibrationValueX`, `…Y` and `…Z`. These are factors in millionths, by which sizes and heights are multiplied.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS)
- [lextfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/lextfile.c)
- [lext.py](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/surfalize/file/lext.py)
