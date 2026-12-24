---
id: game-boy-tile-data
name: "Game Boy tile data (2bpp)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["2bpp", "1bpp", "gb", "tilemap", "attrmap", "pal"]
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

The Game Boy's own form has 2 bits per pixel. `rgbgfx` can also write 1 bit per pixel (`.1bpp`): it leaves out the second byte of each line, which would be all zeros.

The same program can write three more files that belong to a picture: a map of the tiles (`.tilemap`), a map of their attributes for the Game Boy Color (`.attrmap`) and the palettes (`.pal`).

## What opens it

| Program | What it does |
|---|---|
| [rgbgfx](https://rgbds.gbdev.io/docs/master/rgbgfx.1) (RGBDS) | makes the data from PNG; in "reverse mode" it turns it back into PNG |
| [retro-image](https://github.com/emoon/retro-image/blob/b6fa515f35c55508a1593f64953b8b8807c6d462/crates/retro-image/src/platform/game_boy/rgbgfx.rs) | puts the picture together from the tiles, the maps and the palettes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Pan Docs: Tile Data](https://gbdev.io/pandocs/Tile_Data.html)
- [Manual of rgbgfx](https://github.com/gbdev/rgbds/blob/6dce9f00af44a739b08fd1f74dfdfe9dc937adae/man/rgbgfx.1): its section on output files describes the tiles, maps and palettes

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Game Boy Printer capture](../g/game-boy-printer-capture.md): prints made of the same tiles

## Technical specification

From Pan Docs: 16 bytes per square, two for each line. For each pixel, the first byte has the low bit of the colour number and the second the high bit. The leftmost pixel is the highest bit. The size of the whole picture and the colours are not stored.

The other files of `rgbgfx`, from its manual; none has a header:

- **Map of tiles:** one byte for each square of the picture with the number of its tile, row by row from the top left, or column by column if the program was told so. Numbers above 255 start again at 0.
- **Map of attributes:** one byte for each square in the same order. Bit 6 mirrors the tile vertically, bit 5 horizontally, bit 3 is the bank of the tile, bits 0 to 2 the number of the palette. Bits 7 and 4 are 0.
- **Palettes:** two bytes for each colour, low byte first, with 5 bits each of red (lowest), green and blue; bit 15 is 0. Places without a colour hold FFFFh. By default a palette has four colours.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Game_Boy>
- <https://rgbds.gbdev.io/docs/master/rgbgfx.1>
- [Pan Docs: Tile Data](https://gbdev.io/pandocs/Tile_Data.html)
