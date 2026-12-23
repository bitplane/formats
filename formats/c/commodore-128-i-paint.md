---
id: commodore-128-i-paint
name: "Commodore 128 I Paint"
also_known_as: []
kinds: ["raster"]
extensions: ["ip"]
mime_types: []
platforms: ["Commodore 128"]
developers: []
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

- Description: <https://github.com/Sembiance/dexvert/blob/master/SUPPORTED.md>

## Samples

- [dexvert samples: iPaint](https://sembiance.com/fileFormatSamples/image/iPaint/)

## Original software

None recorded yet.

## Related formats

- [BASIC 8](../c/commodore-128-basic-8.md): the same format without colours

## Technical specification

From RECOIL's source. The header and the pixels are those of [BASIC 8](../c/commodore-128-basic-8.md). After the pixels come the letters `COLR` and packed colours. Each group of 8 lines has two rows of colours, one for the even and one for the odd lines. A byte has two colours for 8 pixels next to each other.

## Open questions and notes

None recorded yet.

## Sources

- Date: [RECOIL news](https://recoil.sourceforge.net/news.html) (read since version 4.1.0, 18 October 2017)
- [recoil: `recoil.fu` line 10245](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10245)
