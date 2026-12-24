---
id: ultima-3-graphics
name: "Ultima III graphics"
also_known_as: ["Ultima III ULT tiles", "Exodus IBM picture", "Ultima III Upgrade EGA, VGA"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["ult", "ibm", "ega", "vga"]
mime_types: []
platforms: ["DOS"]
developers: ["Origin Systems"]
first_released: "<=1983"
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

# Ultima III graphics

The map tiles, letters and title pictures of Ultima III: Exodus for the PC, in four colours, and those of the "Ultima III Upgrade" by fans, in 16 or 256 colours.

## How to recognise it

None of the files has a signature. The names tell what they are: `SHAPES.ULT` tiles, `CHARSET.ULT` letters, `MOONS.ULT` the phases of the moons, `EXOD.IBM` and `BLANK.IBM` full screens.

## Versions and variants

| Ending | What differs |
|---|---|
| `.ULT`, `.IBM` | the original, 2 bits a pixel |
| `.EGA` | the upgrade, 4 bits a pixel |
| `.VGA` | the upgrade, one byte a pixel |

Versions for other computers were not looked into. `SHRINE.IMG`, `TIME.IMG`, `FOUNTAIN.IMG` and `BRAND.IMG` are not pictures: they are maps of 11 × 11 tile numbers.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | shows all three kinds while the game runs |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Ultima III technical notes for CGA](https://www.oocities.org/nodling/ultima/text/ultima3/u3tech_cga.txt) by nodling, 2004: tiles and letters
- ScummVM: [`shapes.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima3/gfx/shapes.cpp), [`charset.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima3/gfx/charset.cpp), [`pic_decoder.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima3/gfx/pic_decoder.cpp) and [`title.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima3/views/title.cpp)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Ultima II graphics](../u/ultima-2-graphics.md) and [Ultima IV graphics](../u/ultima-4-graphics.md): the games before and after

## Technical specification

**Tiles** (`SHAPES.ULT`): 80 tiles of 64 bytes, each 16 × 16 pixels with 2 bits, high bits first. The 8 even rows come first, then the 8 odd ones.

**Letters** (`CHARSET.ULT`, `MOONS.ULT`): 16 bytes each, 8 × 8 pixels, in the same way. There are 128 letters.

**Full screens** (`.IBM`): 320 × 200, 2 bits a pixel, 80 bytes a row. The even rows start at 0, the odd rows at `2000` (hexadecimal).

**Upgrade:** `.EGA` files have 4 bits a pixel, high half first, so 32,000 bytes for a screen. `.VGA` files have one byte a pixel, 64,000 for a screen. The rows are in plain order. ScummVM takes the colours for `.VGA` from its own data, so where the upgrade keeps them is not known.

## Open questions and notes

- The notes by nodling call the two halves of a tile bit planes. By ScummVM's reading they are even and odd rows, as in the memory of a CGA card.

## Sources

- Date: <https://en.wikipedia.org/wiki/Ultima_III:_Exodus> (1983, also for the IBM PC)
- [Ultima III technical notes for CGA](https://www.oocities.org/nodling/ultima/text/ultima3/u3tech_cga.txt)
- [`shapes.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima3/gfx/shapes.cpp)
- [`charset.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima3/gfx/charset.cpp)
- [`pic_decoder.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima3/gfx/pic_decoder.cpp)
- [`title.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima3/views/title.cpp)
