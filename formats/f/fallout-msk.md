---
id: fallout-msk
name: "Fallout 2 world map mask (MSK)"
also_known_as: ["walk mask"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["msk"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["Black Isle Studios"]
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
needs: ["date", "samples"]
---

# Fallout 2 world map mask (MSK)

A black and white picture that lies over one piece of the world map in Fallout 2 and says where the player's party can't walk, for example at sea. The [FRM](../f/fallout-frm.md) picture of the same piece is what the player sees.

## How to recognise it

There is no header. The file always has 13,200 bytes. The text file `worldmap.txt` names it with the key `walk_mask_name`, and it lies in the folder `data`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Fallout 2 Reference Edition](https://github.com/alexbatalov/fallout2-re) | an open rebuild of the game that uses the masks |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MSK file format](https://fodev.net/files/fo2/msk.html): layout, a recipe for writing it and how the game uses it
- [`worldmap.c`](https://github.com/alexbatalov/fallout2-re/blob/b135fc46ef40c4aecd156f3cebcf88ec531bb8ac/src/game/worldmap.c) of Fallout 2 Reference Edition: function `wmWorldPosInvalid`

## Samples

None recorded yet.

## Original software

- [Fallout 2](https://archive.org/details/fallout-2-1998-interplay-cd): 1998, disc image
- [Fallout 2 on Steam](https://store.steampowered.com/app/38410/): sold for Windows
- [Fallout 2 Classic 2.0.0.4](https://archive.org/details/fallout_2_classic_2.0.0.4_mac_gog_20240223): for macOS, as sold by GOG

The files are not visible in the file lists.

## Related formats

- [Fallout FRM animation](../f/fallout-frm.md): the pictures of the game

## Technical specification

A mask is 352 × 300 pixels with 1 bit each: 300 rows of 44 bytes, from the top. A piece of the map is only 350 pixels wide, so the last two bits of a row are not used.

The usual way to show a mask takes the lowest bit of a byte as the left pixel. 1 is blocked, 0 is free. Older notes and some converters have black and white the other way round.

The game itself reads the mask in a coarse way. It takes the right byte, but then tests only one bit for all eight pixels in it: bit number (byte in the row) modulo 4. So the finer shape inside a byte has no effect. The rebuilt source of the game does this, and the document warns about it too.

## Open questions and notes

None recorded yet.

## Sources

- <https://en.wikipedia.org/wiki/Fallout_2>: year of the game
- [MSK file format](https://fodev.net/files/fo2/msk.html)
- [`worldmap.c`](https://github.com/alexbatalov/fallout2-re/blob/b135fc46ef40c4aecd156f3cebcf88ec531bb8ac/src/game/worldmap.c)
