---
id: spring-map
name: "Spring map and map tiles (SMF, SMT)"
also_known_as: ["Spring Map Format", "SM2"]
kinds: ["texture", "game graphics, sprite or bitmap font"]
extensions: ["smf", "smt"]
mime_types: []
platforms: ["Windows", "Linux"]
developers: []
first_released: "<=2006"
date_basis: "sourced limit: the header is in the engine's source since May 2006"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "samples"]
---

# Spring map and map tiles (SMF, SMT)

A landscape for games made with the Spring engine, a free engine for strategy games. The ground picture is cut into tiles of 32 × 32 pixels, which are in the SMT file. The SMF file says where each tile goes. It also has the heights, a small picture of the whole map and more.

## How to recognise it

An SMF file starts with `spring map file`, an SMT file with `spring tilefile`. In both, a byte 0 ends the text.

## Versions and variants

Only version 1 is known. An older kind of map, before this one, isn't described here.

## What opens it

| Program | What it does |
|---|---|
| [Spring](https://github.com/spring/spring) | the engine itself |
| [springrts_smf_compiler](https://github.com/Beherith/springrts_smf_compiler) | makes maps from pictures and takes maps apart |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Spring: [header file with the description](https://github.com/spring/spring/blob/2925abc99980eb3b08f421a6a45a184938611c40/rts/Map/SMF/SMFFormat.h)
- [Page of the engine's wiki about SMT](https://github.com/tomjn/spring-recoil-wiki/blob/d872351cd163daf0edfca316c5a1786395e35ecb/docs/mapdev-smt-format.md), as a copy
- springrts_smf_compiler: [reader and writer](https://github.com/Beherith/springrts_smf_compiler/blob/77a5f33e3bd1fe98e488adc971183f35934da73f/src/pymapconv.py)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): describes DXT1

## Technical specification

Numbers have the low byte first and 4 bytes, unless said otherwise. Offsets count from the start of the file.

**SMT**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 16 | `spring tilefile` and a byte 0 |
| 16 | 4 | version, 1 |
| 20 | 4 | number of tiles |
| 24 | 4 | side of a tile in pixels, 32 |
| 28 | 4 | packing, 1: DXT1 |
| 32 | 680 each | tiles |

A tile is DXT1 in four sizes: 32, 16, 8 and 4 pixels wide, with 512 + 128 + 32 + 8 bytes.

**SMF.** The size of the map, x by y, is counted in squares. Both numbers can be divided by 128. A square is 8 × 8 pixels of the ground picture, so a tile covers 4 × 4 squares.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 16 | `spring map file` and a byte 0 |
| 16 | 4 | version, 1 |
| 20 | 4 | a random number for the map |
| 24 | 4 | x |
| 28 | 4 | y |
| 32 | 4 | distance between two heights, 8 |
| 36 | 4 | pixels for a square, 8 |
| 40 | 4 | side of a tile, 32 |
| 44 | 4 | lowest height, a float |
| 48 | 4 | largest height, a float |
| 52 | 4 | offset of the heights |
| 56 | 4 | offset of the kinds of ground |
| 60 | 4 | offset of the tile table |
| 64 | 4 | offset of the small picture |
| 68 | 4 | offset of the metal |
| 72 | 4 | offset of the objects |
| 76 | 4 | number of extra headers |
| 80 | | extra headers |

| Part | Content |
|---|---|
| heights | (x + 1) × (y + 1) numbers of 2 bytes. 0 stands for the lowest height and 65535 for the largest |
| kinds of ground | x/2 × y/2 bytes |
| metal | x/2 × y/2 bytes |
| small picture | DXT1, 1024 × 1024 pixels, and eight smaller copies down to 4 × 4: 699048 bytes in all |
| tile table | number of SMT files, number of all tiles. For each file the number of its tiles and its name, ended by a byte 0. Then x/4 × y/4 numbers: the tile for each place, counted from 0 through all files |
| objects | number of kinds and number of objects. The names of the kinds, each ended by a byte 0. Then 24 bytes for each object: kind, place x, y (height) and z, direction and size, all floats but the first. 65536 steps of direction are a full turn |

An extra header has its own size, its kind and its content. The only kind in use is 1, for plants: 12 bytes in all, with the offset of x/4 × y/4 bytes, where 1 is grass.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://github.com/spring/spring/commit/a3a65f3443cc8776fd9956022fc4dc13c801122d>
- [header file with the description](https://github.com/spring/spring/blob/2925abc99980eb3b08f421a6a45a184938611c40/rts/Map/SMF/SMFFormat.h)
- [Page of the engine's wiki about SMT](https://github.com/tomjn/spring-recoil-wiki/blob/d872351cd163daf0edfca316c5a1786395e35ecb/docs/mapdev-smt-format.md)
- [reader and writer](https://github.com/Beherith/springrts_smf_compiler/blob/77a5f33e3bd1fe98e488adc971183f35934da73f/src/pymapconv.py)
