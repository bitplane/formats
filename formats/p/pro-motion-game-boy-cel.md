---
id: pro-motion-game-boy-cel
name: "Pro Motion Game Boy CEL"
also_known_as: ["Gameboy CEL"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["cel", "pal"]
mime_types: []
platforms: ["Windows"]
developers: ["Cosmigo"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples"]
---

# Pro Motion Game Boy CEL

Small pictures of 8×8 pixels, one after another without a head. The pixel art program Pro Motion writes them as a set of tiles for the Game Boy. The colours are in a second file.

## How to recognise it

There is no signature. The size of the file is a multiple of 64 bytes. The palette is exactly 512 bytes long.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Pro Motion | Loads and saves it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Technical Information](https://www.cosmigo.com/promotion/docs/onlinehelp/technicalInfos.htm) in the documentation of Pro Motion

## Samples

None recorded yet.

## Original software

- [Pro Motion 4.0.1](https://archive.org/details/pm401ed_zip) (1999) for Windows
- [Pro Motion 4.2](https://archive.org/details/pm42fd_zip) (June 2000), demo version for Windows
- [Pro Motion today](https://www.cosmigo.com/pixel_animation_software/downloads), the maker's page, with a free edition

The technical part of the [manual of version 4](https://archive.org/details/ETC3209) (1998) doesn't name this format.

## Related formats

- [Pro Motion tile map](../p/pro-motion-tile-map.md)
- [Animator PIC/CEL](../a/animator-pic-cel.md): another format with the same ending.

## Technical specification

One byte per pixel. The eight pixels of the first row of a tile come first, then those of the next row. The next tile follows at once. The width and height of the whole picture aren't stored.

The palette (`.pal`) has two bytes per colour, 256 colours:

| Bits | Meaning |
|---|---|
| 0–4 | Red |
| 5–9 | Green |
| 10–14 | Blue |
| 15 | Not used |

## Open questions and notes

- Pro Motion's own palettes have the same ending but are 768 bytes long: red, green and blue for each of 256 colours, one byte each.

## Sources

- Date: no source
- [Technical Information](https://www.cosmigo.com/promotion/docs/onlinehelp/technicalInfos.htm)
