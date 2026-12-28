---
id: rpg-toolkit-tileset
name: "RPG Toolkit tileset"
also_known_as: ["TST", "ISO tileset"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["tst", "iso"]
mime_types: []
platforms: ["Windows"]
developers: ["Christopher Matthews"]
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
needs: ["date"]
---

# RPG Toolkit tileset

Square pictures from which the maps of games made with the RPG Toolkit are built. The RPG Toolkit is a free program for making role-playing games.

## How to recognise it

No mark. The first number is the version: 20 or 21 for `.tst` files (version 2.0 and 2.1) and 30 for `.iso` files.

## Versions and variants

| Detail | Tile |
|---|---|
| 1 | 32×32, 24-bit colour |
| 2 | 16×16, 24-bit colour |
| 3, 5 | 32×32, 256 colours |
| 4, 6 | 16×16, 256 colours |
| 150 | tile for maps seen at an angle, stored as 32×32 in 24-bit colour; `.iso` files, since version 3.0.4 of the program |

## What opens it

| Program | What it does |
|---|---|
| [RPG Toolkit](https://github.com/chrisbmatthews/rpgtoolkit) | the program itself, free with source |

## Documentation

- [RPG Toolkit, `CommonTileset.bas`](https://github.com/chrisbmatthews/rpgtoolkit/blob/9191b9191c9bda0998c6faae16929b3331ed2ead/vb/tkCommon/modules/CommonTileset.bas): description, reader and writer

## Samples

- [`default.tst`](https://github.com/chrisbmatthews/rpgtoolkit/blob/9191b9191c9bda0998c6faae16929b3331ed2ead/build/game/Basic/Tiles/default.tst) and [`char.tst`](https://github.com/chrisbmatthews/rpgtoolkit/blob/9191b9191c9bda0998c6faae16929b3331ed2ead/build/game/Basic/Tiles/char.tst) from the example game

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The header has three numbers of 16 bits:

| Offset | Meaning |
|---|---|
| 0 | version |
| 2 | number of tiles |
| 4 | detail, see above |

The tiles follow without a gap. Each is stored column by column. In 24-bit tiles the colour with red 0, green 1 and blue 2 is see-through. In tiles with 256 colours it is colour 255.

## Open questions and notes

- The ending `.iso` is far better known for images of CDs.

## Sources

- Date: no source
- [RPG Toolkit, `CommonTileset.bas`](https://github.com/chrisbmatthews/rpgtoolkit/blob/9191b9191c9bda0998c6faae16929b3331ed2ead/vb/tkCommon/modules/CommonTileset.bas)
