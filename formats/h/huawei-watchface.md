---
id: huawei-watchface
name: "Huawei Watch Face"
also_known_as: ["hwt watch face", "com.huawei.watchface"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["hwt"]
mime_types: []
platforms: ["smartwatches"]
developers: ["Huawei"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "versions"]
---

# Huawei Watch Face

A watch face for Huawei's watches. It is a ZIP archive with a short description, preview pictures and one binary file, `com.huawei.watchface`, which holds the layout and all the pictures of the face. Phone themes by Huawei have the same extension.

## How to recognise it

A ZIP archive with an entry named `com.huawei.watchface`. Themes for phones have an entry `icons` instead.

The pictures inside the binary file start with the bytes 45 23 88 88.

## Versions and variants

- **Binary version 2** has a table with the place of every picture. The Watch Fit 3 uses it.
- **An older layout** is read by a second program, which looks for four bytes 0x55 and expects the pictures after them.
- In some files `com.huawei.watchface` is itself a ZIP archive with `.bin` files.
- Some faces are encrypted. The readers can't open those.

## What opens it

| Program | What it does |
|---|---|
| [huawei-hwt-from-scratch](https://github.com/lclpsoz/huawei-hwt-from-scratch/blob/c41ab8e75e313ebd0b78fd2f5efc05c292aef3f7/README.md) (Python) | describes version 2 and builds new faces |
| [HuaweiWatchfaceRepacker](https://github.com/NanoGolum/HuaweiWatchfaceRepacker/blob/d11d2333d1964d1a2682c093102dfe52de9b3d5e/HuaweiWatchfaceRepacker.dpr) (Delphi) | takes the pictures out as BMP and puts changed ones back |
| [Huawei-Watchface-Extractor-Python](https://github.com/BlackHatDevX/Huawei-Watchface-Extractor-Python/blob/ce878f0c0b8a307eb095ef5aa001c2603b62aa3c/watchface_extractor.py) (Python) | takes the pictures out of the older layout |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [huawei-hwt-from-scratch](https://github.com/lclpsoz/huawei-hwt-from-scratch/blob/c41ab8e75e313ebd0b78fd2f5efc05c292aef3f7/README.md) describes the file from looking at free watch faces. A description by Huawei wasn't found.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Huawei and Honor Phone Theme](../h/huawei-theme.md)

## Technical specification

**The ZIP archive**

| Entry | What it is |
|---|---|
| `com.huawei.watchface` | the layout and the pictures |
| `description.xml` | root `HwTheme`, with title, author, designer, screen, version and font. The screen is a code such as `HWHD13` for the Watch Fit 3 |
| `preview/cover.jpg`, `preview/aod.jpg`, `preview/icon_small.jpg` | previews |

**`com.huawei.watchface`, version 2.** All numbers are low byte first.

| Offset | Size | What it is |
|---|---|---|
| 0 | 2 | version, 2 |
| 2 | 2 | length of the layout |
| 4 | 4 | length of the table |
| 8 | 4 | length of all pictures |
| 12 | 4 | 0 |
| 16 | | the layout, then the table, then the pictures |

The four lengths together, with the 16 bytes of the header, are the size of the file.

- The layout is a protocol buffer message with a background, the time, the date and other elements. An element is a fixed picture, a list of pictures, a number or a clock hand. There can be a second set for the always-on display.
- The table has two numbers of 4 bytes for each picture: where it starts, counted from the start of the picture part, and its length. The length can be 0.
- The layout names a picture by three digits. They count from 1 in the table.

**A picture**

| Offset | Size | What it is |
|---|---|---|
| 0 | 4 | 0x88882345 |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | | pixels |

A pixel is 4 bytes: blue, green, red and alpha. The alpha isn't multiplied into the colours. The first row is the top one, and the first pixel the left one.

Runs of the same pixel are packed. The word 0x23456789 (bytes 89 67 45 23) says that a run follows: next comes the pixel, then a 4-byte number that says how many pixels the run has in all. A run can go on into the next row.

## Open questions and notes

- The Delphi program writes a run only for more than three equal pixels.
- The reader for the older layout doesn't check the first four bytes of a picture.
- Still to find: layout of the older binary version

## Sources

- Date: no source
- [huawei-hwt-from-scratch, README](https://github.com/lclpsoz/huawei-hwt-from-scratch/blob/c41ab8e75e313ebd0b78fd2f5efc05c292aef3f7/README.md)
- [HuaweiWatchfaceRepacker](https://github.com/NanoGolum/HuaweiWatchfaceRepacker/blob/d11d2333d1964d1a2682c093102dfe52de9b3d5e/HuaweiWatchfaceRepacker.dpr)
- [Huawei-Watchface-Extractor-Python](https://github.com/BlackHatDevX/Huawei-Watchface-Extractor-Python/blob/ce878f0c0b8a307eb095ef5aa001c2603b62aa3c/watchface_extractor.py)
