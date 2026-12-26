---
id: mads-engine-graphics
name: "MADS engine graphics (MADSPACK)"
also_known_as: ["MADSPACK", "PIK", "HAG"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["ss", "ff", "tt", "mm", "art", "pik", "hag"]
mime_types: []
platforms: ["DOS", "Classic Mac OS"]
developers: ["MicroProse"]
first_released: "<=1992"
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

# MADS engine graphics (MADSPACK)

Sprites, fonts, tiled backgrounds and pictures of MicroProse games made with its adventure system, MADS: Rex Nebular and the Cosmic Gender Bender (1992), Return of the Phantom (1993) and Dragonsphere (1994). Sid Meier's Colonization (1994) uses some of the same files. All of them are kept in a container called MADSPACK, which holds up to 16 blocks, packed or plain.

## How to recognise it

The file starts with `MADSPACK 2.0` and byte 26. The ending tells what the blocks are.

## Versions and variants

| Ending | What it holds |
|---|---|
| `.ss` | a series of sprites |
| `.ff` | a font |
| `.tt` with `.mm` | the tiles of a background, and the map that puts them together |
| `.art` | a background of Rex Nebular in one piece |
| `.pik` | a picture of Colonization |

An older container starts with `MADSPACK 1.0`. There packing 1 is the method of PKWARE's Data Compression Library.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the three adventures from their original files |
| [mpskit](https://github.com/institution/mpskit) | converts sprites, fonts, `.art` and `.pik` to PNG and back; also for Colonization |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`pack.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mads/core/pack.cpp) for the container, [`pfab.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mads/core/pfab.cpp) for the packing, [`sprite.h`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mads/core/sprite.h) and [`sprite_0.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mads/core/sprite_0.cpp) for sprites, [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mads/core/font.cpp), and [`tile.h`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mads/core/tile.h) for backgrounds
- mpskit: [`madspack.py`](https://github.com/institution/mpskit/blob/8c30544b51d1b4ab68f3a465784239c24b660e24/madspack.py), [`ss.py`](https://github.com/institution/mpskit/blob/8c30544b51d1b4ab68f3a465784239c24b660e24/ss.py), [`ff.py`](https://github.com/institution/mpskit/blob/8c30544b51d1b4ab68f3a465784239c24b660e24/ff.py), [`art.py`](https://github.com/institution/mpskit/blob/8c30544b51d1b4ab68f3a465784239c24b660e24/art.py), [`pik.py`](https://github.com/institution/mpskit/blob/8c30544b51d1b4ab68f3a465784239c24b660e24/pik.py), [`palette.py`](https://github.com/institution/mpskit/blob/8c30544b51d1b4ab68f3a465784239c24b660e24/palette.py) and [`hag.py`](https://github.com/institution/mpskit/blob/8c30544b51d1b4ab68f3a465784239c24b660e24/hag.py)

## Samples

None recorded yet.

## Original software

Rex Nebular and the Cosmic Gender Bender, Return of the Phantom, Dragonsphere and Sid Meier's Colonization, by MicroProse.

## Related formats

- [M4 engine graphics (M4SS)](../m/m4-engine-graphics.md)
- [The Legacy: Realm of Terror graphics (MCC)](../l/legacy-realm-of-terror-graphics.md): another game that mpskit reads

## Technical specification

All numbers are little-endian. Colours have red, green and blue from 0 to 63.

### MADSPACK

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | `MADSPACK 2.0` |
| 12 | 2 | 26 |
| 14 | 2 | number of blocks |
| 16 | 16 × 10 | list of blocks |
| 176 | | the blocks, one after another |

Each entry of the list:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | packing: 0 none, 1 FAB; ScummVM also names 2 for zip and 3 for PKWARE |
| 1 | 1 | kind of file, used to decide what stays in memory |
| 2 | 4 | size after unpacking |
| 6 | 4 | size in the file |

### FAB packing

`FAB` and a byte s, such as 12. Then 16-bit words of control bits, lowest bit first, with the data bytes in between. A new word is read when one bit of the old one is left.

| Bits | Meaning |
|---|---|
| 1 | one plain byte |
| 0, 0, a, b | copy 2a + b + 2 bytes; the distance back is 256 minus the next byte |
| 0, 1 | a longer copy; two bytes follow, l and h |

For a longer copy, the low 16 − s bits of h are the length. The bits above them, put in front of l, make a number of s bits; the distance back is 2^s minus that number. The length has 2 added. If it is 0, another byte follows: 0 ends the data, 1 does nothing, and any other value plus 1 is the length.

### Sprites (`.ss`)

Block 1 is the header, 152 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | 1 if each sprite is packed with FAB by itself |
| 38 | 2 | number of sprites |
| 40 | 104 | data for a figure that walks |
| 148 | 4 | size of the pixels |

Block 2 has 16 bytes for each sprite: 32-bit place in block 4, 32-bit size, then x, y, width and height, 16 bits each. Block 3 is the palette and block 4 the pixels.

**Palette:** a 16-bit number of colours, then 6 bytes for each: red, green, blue, and three bytes that aren't part of the colour. Colonization has 256 × 3 bytes instead.

**Pixels:** each row starts with a byte that tells its kind.

| Kind | Row |
|---|---|
| 255 | empty |
| 254 | pixels one by one; 254 starts a run: length, then colour; 255 ends the row |
| 253 | only runs: length, then colour; 255 ends the row |
| 252 | end of the picture |

Colour 253 is clear, and so is the rest of a row that ends early.

### Font (`.ff`)

One block: height, greatest width, 128 widths of 1 byte, 128 places of 16 bits counted from the start of the block, then the letters. The first letter is character 1. A pixel has 2 bits, highest first; a row is (width + 3) / 4 bytes.

### Backgrounds

**`.art`:** block 1 has the width and height, 16 bits each, and a palette as in a sprite file. Block 2 has the pixels, one byte each.

**`.pik`:** block 1 has the height and then the width, 16 bits each, and two numbers that aren't explained. Block 2 has the pixels, block 3 the palette of 256 × 3 bytes.

**`.tt`:** block 1 starts with the number of tiles, their width and height, and the packing, 16 bits each. Block 2 has the 32-bit place of each tile, block 3 the palette, block 4 the colours that move. The tiles follow after the blocks, each packed by itself; their places are counted from the end of the last block.

**`.mm`:** block 1 is a header of 52 bytes, with 16-bit numbers for the tiles across at 4, the tiles down at 6, and the width and height of a tile at 8 and 10. Block 2 has a 16-bit number for each tile, row by row; the first tile is 0.

### Archive (`.hag`)

`MADSCONCAT 1.0`, bytes 26 and 0, and a 16-bit number of files. Each file has a 32-bit place, a 32-bit size and a name of 14 bytes.

## Open questions and notes

- The two readers name some fields of the sprite header differently. What is given here is what both use.
- mpskit wasn't sure whether the rows of a letter are filled up to whole bytes; ScummVM's code does so.

## Sources

- <https://en.wikipedia.org/wiki/Rex_Nebular_and_the_Cosmic_Gender_Bender>
- <https://en.wikipedia.org/wiki/Return_of_the_Phantom>
- <https://en.wikipedia.org/wiki/Dragonsphere>
- <https://en.wikipedia.org/wiki/Sid_Meier%27s_Colonization>
- [`pack.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mads/core/pack.cpp)
- [`pfab.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mads/core/pfab.cpp)
- [`sprite.h`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mads/core/sprite.h)
- [`sprite_0.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mads/core/sprite_0.cpp)
- [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mads/core/font.cpp)
- [`tile.h`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mads/core/tile.h)
- [`madspack.py`](https://github.com/institution/mpskit/blob/8c30544b51d1b4ab68f3a465784239c24b660e24/madspack.py)
- [`ss.py`](https://github.com/institution/mpskit/blob/8c30544b51d1b4ab68f3a465784239c24b660e24/ss.py)
- [`ff.py`](https://github.com/institution/mpskit/blob/8c30544b51d1b4ab68f3a465784239c24b660e24/ff.py)
- [`art.py`](https://github.com/institution/mpskit/blob/8c30544b51d1b4ab68f3a465784239c24b660e24/art.py)
- [`pik.py`](https://github.com/institution/mpskit/blob/8c30544b51d1b4ab68f3a465784239c24b660e24/pik.py)
- [`palette.py`](https://github.com/institution/mpskit/blob/8c30544b51d1b4ab68f3a465784239c24b660e24/palette.py)
- [`hag.py`](https://github.com/institution/mpskit/blob/8c30544b51d1b4ab68f3a465784239c24b660e24/hag.py)
