---
id: game-boy-tile-data
name: "Game Boy tile data (2bpp)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["2bpp", "gb"]
mime_types: []
platforms: ["Game Boy"]
developers: ["Nintendo"]
first_released: "1989"
date_basis: "sourced limit: the year the console came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Game Boy tile data (2bpp)

The way the Nintendo Game Boy stores its graphics: small squares of 8 by 8 pixels in four shades. Programmers keep such data in files, usually named `.2bpp`, to be built into a game.

## How to recognise it

Extension `.2bpp`. There is no signature. The size is a multiple of 16 bytes.

## Versions and variants

The Game Boy's own form has 2 bits per pixel. `rgbgfx` can also write 1 bit per pixel.

## What opens it

| Program | What it does |
|---|---|
| [rgbgfx](https://rgbds.gbdev.io/docs/master/rgbgfx.1) (RGBDS) | makes the data from PNG; in "reverse mode" it turns it back into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Pan Docs: Tile Data](https://gbdev.io/pandocs/Tile_Data.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From Pan Docs: 16 bytes per square, two for each line. For each pixel, the first byte has the low bit of the colour number and the second the high bit. The leftmost pixel is the highest bit. The size of the whole picture and the colours are not stored.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Game_Boy>
- <https://rgbds.gbdev.io/docs/master/rgbgfx.1>
- [Pan Docs: Tile Data](https://gbdev.io/pandocs/Tile_Data.html)
