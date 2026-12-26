---
id: hyperspace-delivery-boy-graphics
name: "Hyperspace Delivery Boy! graphics (MPC)"
also_known_as: ["MPC", "MSD"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["mpc", "msd"]
mime_types: []
platforms: ["Linux", "Windows", "Windows Mobile"]
developers: ["Monkeystone Games"]
first_released: "<=2001"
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

# Hyperspace Delivery Boy! graphics (MPC)

Pictures, tiles, icons and fonts of Hyperspace Delivery Boy! (2001) by Monkeystone Games. They are entries of the game's archive, in 16-bit colour. The Pocket PC version stores them by columns, turned to suit its screen.

## How to recognise it

The archive starts with `MPCU`, `MPCC`, `MSDU` or `MSDC`. Its entries have no marks; the type is in the list of files.

## Versions and variants

| Mark | Data |
|---|---|
| `MPCU` | the game's data, not packed |
| `MPCC` | the same, packed |
| `MSDU`, `MSDC` | a second kind of archive with the same layout, not packed and packed |

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the game from its original files |
| [mpcextract](https://github.com/Yamagi/mpcextract) | takes the entries out of an archive; doesn't convert pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`file-manager.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/hdb/file-manager.cpp) for the archive, [`gfx.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/hdb/gfx.cpp) for pictures, tiles and fonts
- mpcextract: [`mpcextract.cpp`](https://github.com/Yamagi/mpcextract/blob/580dd70b090741c6bb62902edfd95d1b828a0bea/src/mpcextract.cpp) for the archive

## Samples

None recorded yet.

## Original software

Hyperspace Delivery Boy! for Pocket PC, Windows and Linux.

## Related formats

None known.

## Technical specification

All numbers are little-endian. Pixels are 16 bits: 5 red, 6 green, 5 blue.

### Archive

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | mark |
| 4 | 4 | place of the list of files |
| 8 | 4 | not explained |

The list starts with a 32-bit count. Each file then has:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 64 | name; an underscore stands in place of the dot |
| 64 | 4 | place |
| 68 | 4 | size |
| 72 | 4 | size after unpacking |
| 76 | 4 | type |

Types: 1 binary, 2 tile, 3 font, 4 icon, 5 picture. Packed data is a zlib stream.

### Picture

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | width |
| 4 | 4 | height |
| 8 | 64 | name |
| 72 | 4 | skipped by the reader; not in the Pocket PC version |
| 76 | | pixels |

Rows run from the top down. In the Pocket PC version the pixels go by columns, from the bottom up.

### Tile and icon

32 bits of flags, a name of 64 bytes, 32 bits that are skipped, then 32 × 32 pixels in the same order as in a picture. In the Pocket PC version the 32 bits to skip are missing here too.

### Font

Five 32-bit numbers: type (0 fixed width, 1 proportional), number of characters, height, space between characters, space between lines. For each character follow a 32-bit width and a 32-bit place, counted from the end of the header. The letters are 16-bit pixels, in the same order as in a picture.

Magenta (red 255, green 0, blue 255) is clear.

## Open questions and notes

- mpcextract's README counts the place of the list from the end of the header, but its code counts from the start of the file, as ScummVM does. It calls the last two fields of an entry unknown.

## Sources

- <https://wiki.scummvm.org/index.php/Hyperspace_Delivery_Boy!>
- <https://en.wikipedia.org/wiki/Hyperspace_Delivery_Boy!>
- [`file-manager.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/hdb/file-manager.cpp)
- [`gfx.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/hdb/gfx.cpp)
- [`mpcextract.cpp`](https://github.com/Yamagi/mpcextract/blob/580dd70b090741c6bb62902edfd95d1b828a0bea/src/mpcextract.cpp)
