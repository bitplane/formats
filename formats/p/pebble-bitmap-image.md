---
id: pebble-bitmap-image
name: "Pebble bitmap image (PBI)"
also_known_as: ["PBI", "GBitmap"]
kinds: ["raster"]
extensions: ["pbi"]
mime_types: []
platforms: ["smartwatches"]
developers: ["Pebble"]
first_released: "<=2014"
date_basis: "sourced limit: the first commit of pebblebitmap, a tool that makes these files, is of 23 March 2014"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# Pebble bitmap image (PBI)

Unpacked pictures for the apps of Pebble smartwatches: black and white, 8-bit colour, or up to 16 colours with a palette.

## How to recognise it

There is no mark. In a file of version 1 the 4 highest bits of the second number are 1, the bits 1 to 3 give the kind of pixel, and all others are 0. The extension is `.pbi`.

## Versions and variants

| Version | Holds |
|---|---|
| 0 | black and white only; made for Pebble 2.x |
| 1 | the five kinds of pixel below |

## What opens it

| Program | What it does |
|---|---|
| [pbi2png.py](https://github.com/coredevices/PebbleOS/blob/70b6c051bea3b46a85908543c3c07d22f273b248/pebble/tools/pbi2png.py) (Python, part of PebbleOS) | changes it to PNG |
| [bitmapgen.py](https://github.com/coredevices/PebbleOS/blob/70b6c051bea3b46a85908543c3c07d22f273b248/pebble/tools/bitmapgen.py) (Python, part of PebbleOS) | makes it from PNG |
| [pebblebitmap](https://github.com/logbon72/pebblebitmap/tree/e13d45e36d6f2516d2ab49453bfc3ab54ab4f247) (PHP) | makes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bitmap resources (PBI)](https://github.com/coredevices/PebbleOS/blob/70b6c051bea3b46a85908543c3c07d22f273b248/docs/reference/formats/pbi.md), PebbleOS: the whole layout
- [PBI File Format](https://developer.repebble.com/docs/c/Foundation/Resources/File_Formats/PBI_File_Format/), Pebble Developers: the kinds of pixel and how rows are filled up

## Samples

From the tests of PebbleOS:

- [test_graphics_draw_bitmap_1bitBW_test_image.pbi](https://github.com/coredevices/PebbleOS/blob/70b6c051bea3b46a85908543c3c07d22f273b248/pebble/tests/unit/support/fixtures/graphics/test_graphics_draw_bitmap_1bitBW_test_image.pbi)
- [no_litter_crop.png.pbi](https://github.com/coredevices/PebbleOS/blob/70b6c051bea3b46a85908543c3c07d22f273b248/pebble/tests/unit/support/fixtures/graphics/no_litter_crop.png.pbi)

## Original software

None recorded yet.

## Related formats

- [Pebble Draw Command](../p/pebble-draw-command.md): line drawings for the same watches

## Technical specification

All numbers are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | bytes in a row |
| 2 | 2 | flags, see below |
| 4 | 4 | place of the corner, x and y; the watch ignores it |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | | pixels, bytes in a row × height |
| | | palette, only for the kinds 2 to 4 |

**Flags:** bits 1 to 3 are the kind of pixel and bits 12 to 15 the version. Bits 0 and 4 are used only in memory and are 0 in a file. Bits 5 to 11 are reserved.

| Kind | Bits of a pixel | Bytes in a row | Pixels |
|---|---|---|---|
| 0 | 1 | filled up to a multiple of 4 | 1 is white, 0 is black; the lowest bit comes first |
| 1 | 8 | width | a colour |
| 2 | 1 | filled up to a whole byte | place in the palette, highest bit first |
| 3 | 2 | filled up to a whole byte | the same |
| 4 | 4 | filled up to a whole byte | the same |

The palette has 2, 4 or 16 colours. A colour is one byte with 2 bits each for opacity, red, green and blue, from the highest bits down.

## Open questions and notes

None recorded yet.

## Sources

- Date: [pebblebitmap, commits](https://github.com/logbon72/pebblebitmap/commit/503b17a05f990f8d442ac423cf6d480ca6ebd80d)
- [Bitmap resources (PBI)](https://github.com/coredevices/PebbleOS/blob/70b6c051bea3b46a85908543c3c07d22f273b248/docs/reference/formats/pbi.md), PebbleOS
- [`bitmapgen.py`](https://github.com/coredevices/PebbleOS/blob/70b6c051bea3b46a85908543c3c07d22f273b248/pebble/tools/bitmapgen.py) and [`pbi2png.py`](https://github.com/coredevices/PebbleOS/blob/70b6c051bea3b46a85908543c3c07d22f273b248/pebble/tools/pbi2png.py), PebbleOS
- [PBI File Format](https://developer.repebble.com/docs/c/Foundation/Resources/File_Formats/PBI_File_Format/), Pebble Developers
