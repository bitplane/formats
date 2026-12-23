---
id: print-shop-gs-graphic
name: "Print Shop GS graphic"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Apple IIGS"]
developers: ["Broderbund"]
first_released: "~1987"
date_basis: "estimate, with a sourced limit of >=1984"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["printShopGSGraphic"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Print Shop GS graphic

A small clip art picture for the Apple IIGS version of The Print Shop, a program by Broderbund for making cards, signs and banners.

## How to recognise it

No signature. On an Apple disk it has file type `$F8` and extra type `$C323`. The file is 1716 bytes long.

## Versions and variants

| Extra type | What it is |
|---|---|
| `$C313` | one colour, 88x52 |
| `$C323` | eight colours, 88x52 |
| `$C311`, `$C321` | patterns |
| `$C312`, `$C322` | borders |
| `$C316` | font |
| `$C324`, `$C325`, `$C328`, `$C329` | "Full Panel" pictures and an "Editor" file; not described |

From [CiderPress II's notes](https://github.com/fadden/CiderPress2/blob/main/FileConv/Gfx/PrintShop-notes.md).

## What opens it

| Program | What it does |
|---|---|
| deark | reads the eight-colour picture |
| CiderPress II | its notes describe the format and it shows these files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CiderPress II: Print Shop graphics notes](https://github.com/fadden/CiderPress2/blob/main/FileConv/Gfx/PrintShop-notes.md)

## Samples

- [dexvert samples: printShopGSGraphic](https://sembiance.com/fileFormatSamples/image/printShopGSGraphic/)

## Original software

None recorded yet.

## Related formats

- [Print Shop Deluxe library](../p/print-shop-deluxe-library.md): drawings for a later version
- [The Print Shop](../t/the-print-shop.md): the original one-colour art

## Technical specification

An 88x52 picture in three separate planes of 572 bytes, one after another, not compressed. The eight colours are fixed.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Print_Shop>
- [deark: `modules/printshop.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/printshop.c)
- <https://github.com/fadden/CiderPress2/blob/main/FileConv/Gfx/PrintShop-notes.md>
