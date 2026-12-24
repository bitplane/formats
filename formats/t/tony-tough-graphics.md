---
id: tony-tough-graphics
name: "Tony Tough graphics"
also_known_as: ["RoastedMoths engine LOC, LOX", "MPAL resource"]
kinds: ["raster", "animation", "game graphics, sprite or bitmap font"]
extensions: ["loc", "lox", "mpr"]
mime_types: []
platforms: ["Windows"]
developers: ["Nayma Software", "Prograph Research"]
first_released: "<=1999"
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

# Tony Tough graphics

The pictures of Tony Tough and the Night of Roasted Moths, an Italian adventure game for Windows. A location file holds the background of a place and all the things in it, each with its own pictures and animations. The files lie in one large archive.

## How to recognise it

A location starts with `LOC` and the version byte 6, or `LOX` and the version byte 1. The archive ends in `.MPR`. It has no signature at the start; its last four bytes are `END0`, and each entry in it starts with `RESD`. The script file next to it begins with `MPC `.

## Versions and variants

| Kind | What differs |
|---|---|
| `LOC` | 256 colours or 16 bits a pixel; the pixels of items are plain |
| `LOX` | background always in 16 bits a pixel; items in 256 colours are packed |

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | shows the pictures while the game runs |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found apart from ScummVM's source: [`loc.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/tony/loc.cpp), [`gfxcore.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/tony/gfxcore.cpp), [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/tony/font.cpp) and [`mpal.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/tony/mpal/mpal.cpp). One search found tools only for the second game.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

All numbers are little-endian, 4 bytes long unless noted. A name is a length byte and the letters.

### Location

`LOC` file: signature and version, name, 64 bytes (number of the location, x and y of the start; the rest is skipped), 1 byte skipped, width, height, a byte for the colour mode (0 for 256 colours, 1 for 16 bits), then the pixels. With 256 colours a palette of 768 bytes follows them. Then the number of items, and the items.

`LOX` file: signature and version, name, number of the location, x, y, width, height, pixels of 16 bits, number of items, items.

Pixels of 16 bits have 5 bits each for red, green and blue, from high to low.

### Item

1. code, name, depth, a point (x, y), a point for the hot spot, a rectangle (left, top, right, bottom)
2. number of sprites, of sounds and of patterns
3. a byte for the colour mode, and a byte that says whether it has its own palette; if so, and if it has 256 colours, 1,024 bytes of palette: red, green, blue and an unused byte for each colour
4. only in `LOC`: 20 bytes, skipped
5. a byte for an effect and one for its value. With effect 1 the value is a colour that is drawn half clear. With effect 2 the whole picture is
6. only in `LOC`: 106 bytes, skipped
7. the sprites, then the sounds, then the patterns, which say when each sprite is shown

A sprite is a name (only in `LOC`), width, height, a rectangle, 32 skipped bytes (only in `LOC`), then the pixels. In `LOX`, sprites with 256 colours are packed, with the packed size in front, except those with effect 2. Where a sprite is not packed, colour 0 is clear.

A sound is a name, a size and the data. A pattern is a name (only in `LOC`), the speed, a point, a flag for repeating and the number of its slots. A slot has a byte for the kind (2 sprite, 3 sound), its number, a point and a byte for a flag.

**Packing:** each row starts with its length in 2 bytes, counting these. Then three things repeat: a number of clear pixels, a number of half clear pixels, and a number of plain pixels with their bytes. Half clear pixels have no bytes: they take the colour given by the value of effect 1. The numbers are one byte if the picture is at most 255 wide, and `FF` ends the row. In wider pictures they have 2 bytes, and `FFFF` ends the row.

### Archive (MPR)

The last 12 bytes are the packed size of the directory, the number of entries, and `END0`. The directory lies just before them, packed with LZO1X: a number and an offset for each entry. An entry is `RESD`, its size, its packed size, then LZO1X data.

### Font

A letter is 8 bytes of unknown meaning, then one byte for each pixel. The sizes are in the program. The palette is an entry of its own.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Tony_Tough_and_the_Night_of_Roasted_Moths> (Italy, 1999; the ScummVM wiki says 1997)
- [`loc.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/tony/loc.cpp)
- [`gfxcore.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/tony/gfxcore.cpp)
- [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/tony/font.cpp)
- [`mpal.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/tony/mpal/mpal.cpp)
