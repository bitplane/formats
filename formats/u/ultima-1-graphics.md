---
id: ultima-1-graphics
name: "Ultima I graphics"
also_known_as: ["Ultima I tile graphic", "castle.4", "castle.16"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["bin", "4", "16"]
mime_types: []
platforms: ["DOS"]
developers: ["Origin Systems"]
first_released: "<=1987"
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

# Ultima I graphics

The pictures of Ultima I in the DOS version by Origin Systems, a new edition of the game from 1981. There are two full screens and five sets of tiles. Each set of tiles comes three times: for CGA, EGA and the Tandy 1000. None of the files has a header, so a program must know them by name.

## How to recognise it

No signature. The names are fixed: `CASTLE.4`, `CASTLE.16`, `NIF.BIN`, and for the tiles `CGA`, `EGA` or `T1K` followed by `TILES`, `TOWN`, `MOND`, `FIGHT` or `SPACE` and `.BIN`. `CASTLE.16` is 32,000 bytes long, and `EGATILES.BIN` and `T1KTILES.BIN` 6,656.

## Versions and variants

| File | Content |
|---|---|
| `CASTLE.4` | the title screen for CGA |
| `CASTLE.16` | the title screen for EGA and Tandy |
| `NIF.BIN` | the text at the end of the game |
| `xxxTILES.BIN` | 52 tiles of 16 × 16 for the land |
| `xxxTOWN.BIN` | 51 tiles of 8 × 8 for towns and castles |
| `xxxMOND.BIN` | 19 tiles of 16 × 16 for the last fight |
| `xxxFIGHT.BIN` | 7 pictures of 24 × 19: enemy ships in space |
| `xxxSPACE.BIN` | 12 pictures of 32 × 19: ships at a space station |

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | draws the CGA and EGA files when it runs the game |
| [u1-cht](https://github.com/wicanr2/u1-cht) (open source, made with the help of AI: its commits name Claude as co-author) | has a script that turns the Tandy tiles into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ModdingWiki: [Ultima I Full Screen Graphic Format](https://moddingwiki.shikadi.net/wiki/Ultima_I_Full_Screen_Graphic_Format) and [Ultima I Tile Graphic Format](https://moddingwiki.shikadi.net/wiki/Ultima_I_Tile_Graphic_Format), with viewers in FreeBASIC
- ScummVM: [`pic_decoder.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima1/gfx/pic_decoder.cpp) for the title screens, [`map.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima1/data/map.cpp) and [`tiles.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima1/data/tiles.cpp) for the tiles
- u1-cht: [`t1k_tiles_to_png.py`](https://github.com/wicanr2/u1-cht/blob/a7aa26c7d4aa90e07c2fb473cf91739da0aa621b/tools/t1k_tiles_to_png.py)

## Samples

None recorded yet.

## Original software

Ultima I: The First Age of Darkness, the DOS edition by Origin Systems.

## Related formats

- [Ultima II graphics](ultima-2-graphics.md): the next game, with the same screen layout for its four-colour pictures

## Technical specification

**`CASTLE.4`.** 320 × 200 with 2 bits for a pixel, the left one in the highest bits, 80 bytes for a row. As in the memory of the CGA card, the rows 0, 2, 4 and so on come first, 8,000 bytes, then 192 unused bytes, then the rows 1, 3, 5.

**`CASTLE.16`.** 320 × 200 with 4 bits for a pixel, high half first, row by row. The colour numbers don't have their usual meaning: the program sets a palette for this picture. The numbers 0 to 15 stand for these of the standard EGA colours:

- EGA: 0, 8, 7, 15, 15, 2, 10, 6, 12, 7, 13, 11, 1, 9, 7, 15.
- Tandy: the same, except 14 for number 7 and 4 for number 8.

**`NIF.BIN`.** 168 rows of 320 pixels, one bit for each.

**Tiles.** All tiles of a file follow each other.

- CGA: 2 bits for a pixel, row by row.
- EGA: each row has its bits for blue, then green, red and bright. A row of a 16-pixel tile is 8 bytes, two for each.
- Tandy: 4 bits for a pixel, high half first, row by row.

**`FIGHT` and `SPACE`.** Here each picture is stored several times, each time moved to the right by one pixel. So the program can draw it at any place without moving bits. CGA has 4 copies, Tandy 2 and EGA 8. The EGA files have only one bit for a pixel.

CGA uses black, cyan, magenta and white. EGA and Tandy use the standard 16 colours, except on the title screen.

## Open questions and notes

- The colours of `CASTLE.16` are from ModdingWiki. ScummVM has the same list for EGA, as values for the registers of the card. It turns four of them (numbers 1, 5, 7 and 8) into other shades, because it reads the values as those of a 64-colour screen.
- ModdingWiki doesn't know why the pictures of `FIGHT` and `SPACE` are repeated. The reason given here is from the code of ScummVM.
- Wikipedia gives 1986 for the new edition, and 1987 for other computers.

## Sources

- Date: [Wikipedia: Ultima I](https://en.wikipedia.org/wiki/Ultima_I:_The_First_Age_of_Darkness)
- [Ultima I Full Screen Graphic Format](https://moddingwiki.shikadi.net/wiki/Ultima_I_Full_Screen_Graphic_Format)
- [Ultima I Tile Graphic Format](https://moddingwiki.shikadi.net/wiki/Ultima_I_Tile_Graphic_Format)
- [`pic_decoder.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima1/gfx/pic_decoder.cpp)
- [`map.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima1/data/map.cpp)
- [`tiles.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima1/data/tiles.cpp)
- [`t1k_tiles_to_png.py`](https://github.com/wicanr2/u1-cht/blob/a7aa26c7d4aa90e07c2fb473cf91739da0aa621b/tools/t1k_tiles_to_png.py)
