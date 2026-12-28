---
id: commodore-128-i-paint
name: "Commodore 128 I Paint"
also_known_as: []
kinds: ["raster"]
extensions: ["ip"]
mime_types: []
platforms: ["Commodore 128"]
developers: ["Rick Kane"]
first_released: "~1987"
date_basis: "estimate, with a sourced limit of <=2017"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["iPaint"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "original software"]
---

# Commodore 128 I Paint

Pictures from I Paint, a drawing program for the Commodore 128. They have 16 colours.

## How to recognise it

The files have `BRUS` at 2, like those of BASIC 8, but also have `COLR` after the pixels.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: same layout as the BASIC 8 brush |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/SUPPORTED.md>
- [GoDot: IPaint saver](https://www.godot64.de/german/s_ipaint.htm): the header, the colours and the packing (in German)

## Samples

- [dexvert samples: iPaint](https://sembiance.com/fileFormatSamples/image/iPaint/)

## Original software

None found. In December 2026 archive.org was searched for the program for the Commodore 128, without a result.

## Related formats

- [BASIC 8](../c/commodore-128-basic-8.md): the same format without colours

## Technical specification

The header, the bitmap and the packing are those of [BASIC 8](../c/commodore-128-basic-8.md), with the colour mode 2: each group of 8 × 4 pixels has two colours. After the bitmap come `43 4F 4C 52` (COLR) and the colours, packed as well. A byte has the background in the high half and the foreground in the low half.

The colours are in the order of an interlaced screen: the first row is for the lines 0, 2, 4 and 6, the next for 1, 3, 5 and 7, and so on. GoDot writes pictures of 640 × 400 pixels, with a bitmap of 32,000 bytes, and of 320 × 200. RECOIL also takes other sizes, up to 720 × 700.

On disk the names start with `IP.`. GoDot gives pictures without colours names that start with `BRUS.`.

## Open questions and notes

None recorded yet.

## Sources

- Date: [RECOIL news](https://recoil.sourceforge.net/news.html) (read since version 4.1.0, 18 October 2017)
- [recoil: `recoil.fu` line 10245](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10245)
- [GoDot: IPaint saver](https://www.godot64.de/german/s_ipaint.htm)
