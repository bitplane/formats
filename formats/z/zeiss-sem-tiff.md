---
id: zeiss-sem-tiff
name: "Zeiss SEM images"
also_known_as: ["CZ_SEM"]
kinds: ["scientific or geospatial"]
extensions: ["tif"]
mime_types: []
platforms: []
developers: ["Zeiss"]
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
needs: ["date", "original software", "documentation"]
---

# Zeiss SEM images

TIFF pictures from the electron microscopes of Zeiss, with the settings of the microscope in a tag of their own.

## How to recognise it

A TIFF file with the tag 34118.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads, with the size |
| [tifffile](https://github.com/cgohlke/tifffile/blob/dd50937018a11e07a42a8ed966932153947eb9bd/tifffile/tifffile.py) | reads, with all settings |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [zeiss.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/zeiss.c), Gwyddion's reader, in a copy of its source on GitHub
- [tifffile.py](https://github.com/cgohlke/tifffile/blob/dd50937018a11e07a42a8ed966932153947eb9bd/tifffile/tifffile.py), the function `read_cz_sem`

## Samples

- [`test.tif`](https://github.com/ks00x/zeiss_tiff_meta/blob/486d9ebc2574e9d6f58eb50d2f3574c632d2169f/zeisstiffmeta/test.tif) (892,678 bytes), the test picture of a reader

## Original software

Not found. SmartSEM, the program of the microscopes, is not on archive.org, and the [software page of Zeiss](https://www.zeiss.com/microscopy/en/products/software.html) does not name it among its downloads.

## Related formats

- [TIFF](../t/tiff.md): the container
- [Zeiss CZI](../z/zeiss-czi.md), [Zeiss ZVI](../z/zeiss-zvi.md): formats of the light microscopes of the same maker

## Technical specification

From the two readers above. The tag has text. It starts with some lines that only have a number. The size of a point in metres is one of them. Then come pairs of lines. The first has a name in capitals, such as `AP_PIXEL_SIZE`. The second has a readable name, `=` or `:`, and the value with its unit, such as `Image Pixel Size = 2.5 nm`.

Old files only have the lines with numbers.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS)
- [zeiss.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/zeiss.c)
- [tifffile.py](https://github.com/cgohlke/tifffile/blob/dd50937018a11e07a42a8ed966932153947eb9bd/tifffile/tifffile.py)
