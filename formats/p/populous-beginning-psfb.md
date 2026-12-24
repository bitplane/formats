---
id: populous-beginning-psfb
name: "Populous: The Beginning sprite bank (PSFB)"
also_known_as: ["PSFB"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["dat"]
mime_types: []
platforms: ["Windows"]
developers: ["Bullfrog Productions"]
first_released: "<=1998"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Populous: The Beginning sprite bank (PSFB)

Many sprites in one file, from Bullfrog's game Populous: The Beginning. The game's sprites are in files such as `HSPR0-0.DAT`.

## How to recognise it

The file starts with the letters `PSFB`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [PopSpriteEditor](https://github.com/Toksisitee/PopSpriteEditor) | shows, changes, exports and builds banks |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- PopSpriteEditor's source: [`Sprite.h`](https://github.com/Toksisitee/PopSpriteEditor/blob/d9be3cfeec88d3167ed59ae8fd401c1fcfae27c6/PopSpriteEditor/Sprite.h) and [`Sprite.cpp`](https://github.com/Toksisitee/PopSpriteEditor/blob/d9be3cfeec88d3167ed59ae8fd401c1fcfae27c6/PopSpriteEditor/Sprite.cpp). One web search found no written description

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Bullfrog sprites (.dat and .tab)](../b/bullfrog-tab-sprites.md): the same way of storing pixels in the studio's older games, with the table in a file of its own

## Technical specification

Numbers have their low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `PSFB` |
| 4 | 4 | number of sprites |
| 8 | 8 each | table of sprites |

An entry of the table:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 4 | place of the pixels, from the start of the file |

**Pixels.** The rows follow from top to bottom. Read a byte with a sign:

- 1 to 127: that many pixels follow, one byte each
- -1 to -128: that many pixels are clear
- 0: end of the row; what is left of it is clear

The palette isn't in the file. Some sprites are drawn half clear: the program looks their pixels up in a table of shades that is also kept elsewhere.

## Open questions and notes

- The program's author found that some sprites in the game's own bank are damaged: both sizes are 0.

## Sources

- [Wikipedia: Populous: The Beginning](https://en.wikipedia.org/wiki/Populous:_The_Beginning) (1998)
- [`Sprite.h`](https://github.com/Toksisitee/PopSpriteEditor/blob/d9be3cfeec88d3167ed59ae8fd401c1fcfae27c6/PopSpriteEditor/Sprite.h)
- [`Sprite.cpp`](https://github.com/Toksisitee/PopSpriteEditor/blob/d9be3cfeec88d3167ed59ae8fd401c1fcfae27c6/PopSpriteEditor/Sprite.cpp)
