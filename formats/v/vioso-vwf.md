---
id: vioso-vwf
name: "VIOSO warp and blend file (VWF)"
also_known_as: ["Vioso warp/blend data"]
kinds: ["document, catalogue or container"]
extensions: ["vwf"]
mime_types: []
platforms: ["Windows", "Linux"]
developers: ["VIOSO GmbH"]
first_released: "<=2012"
date_basis: "sourced limit: the maker's source code dates the first header to April 2012"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples", "date"]
---

# VIOSO warp and blend file (VWF)

Tells a computer how to bend and shade its picture so that several projectors together make one, for example in a dome. It holds a table with a place in the source picture for each projector pixel, and bitmaps for the soft edges.

## How to recognise it

The first four bytes are `vwf1`, or `vwf0` if the file begins at once with a warp map.

## Versions and variants

The size of the header of a warp map tells its version. Each has everything of the one before it.

| Version | Date in the source | Added |
|---|---|---|
| 1 | April 2012 | sizes, colours, split picture, name |
| 2 | May 2013 | text of 4096 characters, time |
| 3 | August 2015 | shown part of the picture, name of the first display, display ID, computer name |
| 4 | November 2016 | names for fields that were reserved |
| 5 | April 2022 | fields for encryption |

## What opens it

| Program | What it does |
|---|---|
| [VIOSO_API](https://github.com/vioso/VIOSO_API/blob/c45dd3fc321fe27e781299b6f1050ed17130cf7b/README.md) | The maker's open library. Reads and writes all kinds except the compressed one |
| [Vioso vwf calibration Loader](https://legacy.vvvv.org/contribution/vioso-vwf-calibration-loader) | Loads it in vvvv |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Paul Bourke, [vwf - Vioso warp/blend data](https://paulbourke.net/dataformats/vwf/): the simplest kind, with an example file
- VIOSO_API, [VWBTypes.h](https://github.com/vioso/VIOSO_API/blob/c45dd3fc321fe27e781299b6f1050ed17130cf7b/Include/VWBTypes.h), [VWF.h](https://github.com/vioso/VIOSO_API/blob/c45dd3fc321fe27e781299b6f1050ed17130cf7b/VIOSOWarpBlend/VWF.h) and [VWF.cpp](https://github.com/vioso/VIOSO_API/blob/c45dd3fc321fe27e781299b6f1050ed17130cf7b/VIOSOWarpBlend/VWF.cpp)

## Samples

- An example for a 4096×2160 projector on Paul Bourke's page

## Original software

None recorded yet.

## Related formats

- [BMP](../b/bmp.md): format of the blend pictures.

## Technical specification

Numbers are low byte first. Whole numbers and floats have 32 bits.

**Start of the file**

| Offset | Bytes | Content |
|---|---|---|
| 0 | 4 | `vwf1` |
| 4 | 4 | number of blocks. Warp maps and bitmaps are counted one by one |
| 8 | 4 | place of the first block, 16 |
| 12 | 4 | reserved, 0 |

The library also accepts a file without this start: it may begin with a warp map or with a BMP.

**Warp map**

| Offset | Bytes | Content |
|---|---|---|
| 0 | 4 | `vwf0`. The library also takes `vwf2` and `vwf3` |
| 4 | 4 | size of this header |
| 8 | 4 | flags |
| 12 | 4 | number of the monitor |
| 16 | 4 | size of the data in bytes. 0 stands for an empty map |
| 20 | 4 | width |
| 24 | 4 | height |
| 28 | 16 | white, 4 floats |
| 44 | 16 | black, 4 floats |
| 60 | 64 | 16 floats, among them row and column of this part in a split picture, numbers of rows and columns, size of the whole display, place on the desktop, and three values for the black level |
| 124 | 256 | name |

Later versions go on from byte 380. A reader takes the part that it knows and skips the rest up to the size of the header.

| Flag | Meaning |
|---|---|
| 0x1 | data compressed as zip. The library names this but can't read it |
| 0x2 | the picture of this display is split |
| 0x4 | the kind of calibration is given |
| 0x8 | the content has a border of 1% |
| 0x10 | the place on the desktop is valid |
| 0x20 | black level is corrected |
| 0x40 | the map holds points in space |
| 0x80 | the display ID is valid |
| 0x100, 0x200 | blend pictures with 16-bit numbers, with floats |
| 0x400 | encrypted |

Then come width × height entries of four floats, 16 bytes each:

| Kind | Values |
|---|---|
| Flat | place in the source picture across and down, as parts of its width and height. Then 1 if the pixel is used, and 0 |
| In space | x, y and z of the point, then 1 if the pixel is used |

**Blend pictures.** Up to three Windows bitmaps follow a warp map, in this order: blend, black level, white. The library doesn't use the third. Each has the size of the warp map, or 0×0 if there is none. They have the usual 24 or 32 bits per pixel, or 48 or 64 (16-bit numbers), or 96 or 128 (floats). Black level is always in 8-bit colours. As in other BMP files the lowest row comes first unless the height is negative.

The blend is multiplied with the picture, pixel by pixel.

The next `vwf0` begins the map of the next projector.

**Encrypted files** use AES with a 128-bit key that the user gives to the library.

## Open questions and notes

- Paul Bourke writes that a simple entry consists of two floats, u and v. His listing of the entry has four, as in the library. The two others are the mark and a zero.
- VIOSO's own documentation site refuses automatic reading and was not opened.
- Still to find: samples in the zip-compressed kind

## Sources

- Date: <https://github.com/vioso/VIOSO_API/blob/c45dd3fc321fe27e781299b6f1050ed17130cf7b/Include/VWBTypes.h>
- [vwf - Vioso warp/blend data](https://paulbourke.net/dataformats/vwf/)
- [VIOSO_API, VWF.cpp](https://github.com/vioso/VIOSO_API/blob/c45dd3fc321fe27e781299b6f1050ed17130cf7b/VIOSOWarpBlend/VWF.cpp)
- [Vioso vwf calibration Loader](https://legacy.vvvv.org/contribution/vioso-vwf-calibration-loader)
- [VWBTypes.h](https://github.com/vioso/VIOSO_API/blob/c45dd3fc321fe27e781299b6f1050ed17130cf7b/Include/VWBTypes.h)
- [VWF.h](https://github.com/vioso/VIOSO_API/blob/c45dd3fc321fe27e781299b6f1050ed17130cf7b/VIOSOWarpBlend/VWF.h)
