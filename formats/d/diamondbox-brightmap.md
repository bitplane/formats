---
id: diamondbox-brightmap
name: "DiamondBOX BrightMap"
also_known_as: ["BUMP"]
kinds: ["raster"]
extensions: ["bump"]
mime_types: []
platforms: ["Amiga"]
developers: ["Nikolaj Thygesen"]
first_released: "<=2000"
date_basis: "sourced limit: dates of the maps in version 1.12"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# DiamondBOX BrightMap

Maps of light and dark for DiamondBOX, an Amiga program that edits photos in layers and took its ideas from Photogenics. An effect uses such a map to give a picture a surface, for example of wood or rock. The file is an ordinary [PNG](../p/png.md) or [JPEG](../j/jpeg.md) picture with an ending of its own.

## How to recognise it

By the mark of the picture inside. Of the five maps that come with the program, three start with `89 50 4E 47` (PNG) and two with `FF D8 FF E0` (JPEG).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| DiamondBOX (Amiga, closed) | the program itself |
| Any program that reads PNG and JPEG | should read the file once it has the right ending; not tested |
| Konvertor (Windows, closed) | reads the file, by its own list |

## Documentation

- [DiamondBOX 1.12](https://aminet.net/package/gfx/edit/DiamondBOX) at Aminet: what the program does, and the list of its files
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm), which names the format

## Samples

- [DiamondBOX 1.12](https://aminet.net/package/gfx/edit/DiamondBOX): five maps in the folder `BrightMaps` of the package, listed below

## Original software

- [DiamondBOX 1.12](https://aminet.net/package/gfx/edit/DiamondBOX) (2001) at Aminet. The package has no guide, but a folder `developer` with C headers and the source code of an example that loads a picture of an invented raw kind

## Related formats

- [IFF-DEEP](../i/iff-deep.md): a picture format that the program loads and saves

## Technical specification

The maps in the package:

| File | Bytes | Kind | Pixels |
|---|---|---|---|
| `Bumpy.bump` | 5,106 | JPEG, three colours | 120 x 114 |
| `Rings.bump` | 1,226 | PNG, RGBA with 8 bits | 50 x 50 |
| `Rocky.bump` | 13,969 | PNG, RGBA with 8 bits | 135 x 116 |
| `Squaress.bump` | 253 | PNG, RGBA with 8 bits | 50 x 50 |
| `Woody.bump` | 3,815 | JPEG, three colours | 152 x 144 |

The program can also load ILBM and DEEP, but no map in the package is of these kinds.

Its other data files have no ending:

| Folder | What the files are |
|---|---|
| `Brushes` | PNG or ILBM pictures of 100 x 100 pixels |
| `ColorFilters` | ILBM files of 896 bytes with a palette (`CMAP`) and no picture |
| `Convolutions` | short texts, such as `(#3 x #3)` and then the nine numbers of the filter, each behind a `#` |

## Open questions and notes

- Whether the program reads the brightness of a map from its colours or from the alpha channel isn't told

## Sources

- Date: [DiamondBOX 1.12](https://aminet.net/package/gfx/edit/DiamondBOX), whose oldest maps are dated 6 September 2000
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm)
