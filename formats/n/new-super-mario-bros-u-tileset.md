---
id: new-super-mario-bros-u-tileset
name: "New Super Mario Bros. U tileset"
also_known_as: ["NSMBU tileset"]
kinds: ["texture", "document, catalogue or container"]
extensions: ["sarc"]
mime_types: []
platforms: ["Wii U"]
developers: ["Nintendo"]
first_released: ""
date_basis: "no source"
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

# New Super Mario Bros. U tileset

The building blocks of the levels in New Super Mario Bros. U: a picture with all tiles, a normal map, and tables that tell how the tiles behave and join to objects.

## How to recognise it

`SARC` at the start, or `Yaz0` for the files in the folder `unit`, which are packed. Inside are the folders `BG_chk`, `BG_tex` and `BG_unt`.

## Versions and variants

- Sets for `Pa0` have six more pictures for animated tiles

## What opens it

| Program | What it does |
|---|---|
| [Puzzle-Miyamoto](https://github.com/aboood40091/Puzzle-Miyamoto) | editor for tilesets (Python), reads and writes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Nintendo File Formats, [Tileset](https://nintendo-formats.com/games/nsmbu/tileset.html)
- Puzzle-Miyamoto, [`puzzle.py`](https://github.com/aboood40091/Puzzle-Miyamoto/blob/1120273a27f9b858b3165942103cc9e4170b8fb6/puzzle.py): reader and writer

## Samples

None recorded yet.

## Original software

- New Super Mario Bros. U

## Related formats

- [GTX (Wii U)](../w/wii-u-gtx.md), the pictures inside

## Technical specification

The files in the archive. `%` stands for the name of the set.

| Name | Content |
| --- | --- |
| `BG_tex/%.gtx` | picture with the tiles |
| `BG_tex/%_nml.gtx` | normal map |
| `BG_chk/d_bgchk_%.bin` | behaviour, 8 bytes for each tile |
| `BG_unt/%.bin` | how the tiles are laid out in an object |
| `BG_unt/%_hd.bin` | list of objects |

**Picture.** 2048 × 512 pixels, 32 tiles in a row and 8 rows, 256 tiles in all. Each has 64 × 64 pixels: the tile itself with 60 × 60 and a border of 2 pixels on each side. The normal map is laid out the same way.

Animated tiles in sets for `Pa0`: `belt_conveyor_anime.gtx`, `block_anime.gtx`, `block_anime_L.gtx`, `hatena_anime.gtx`, `hatena_anime_L.gtx` and `tuka_coin_anime.gtx`.

An entry in the list of objects (6 bytes, high byte first):

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 2 | place of the object in the layout file |
| 2 | 1 | width in tiles |
| 3 | 1 | height in tiles |
| 4 | 1 | not used |
| 5 | 1 | random choice: 0xXY |

Y is the number of tiles to choose from at random. X forbids equal neighbours: 0 no limit, 1 left and right, 2 above and below, 3 all sides.

**Layout file.** Each object is a row of codes, read from the place given in the list:

| Byte | Meaning |
| --- | --- |
| 0xFF | end of the object |
| 0xFE | end of a row |
| highest bit set | the object is a slope. The first such byte begins its main part, the second the part below. With the bit 0x02 the slope hangs from the ceiling |
| other | a tile of 3 bytes: this byte, number of the tile, and a byte with the set in the lowest 2 bits (`Pa0` to `Pa3`) and an extra value in the upper 6 bits. Set 0 in a file for another set than `Pa0` means an empty place |

An entry in the behaviour file, on the wiki, is written as `....AA.BCCDDEEEE`, one sign for half a byte: A kind of ground, B solidity, C extra values, D values for the collision, E kind of collision (for example 1 rails, 3 coin, 6 brick block, 16 pipe). This is one number of 8 bytes with the low byte first. In the file the bytes are:

| Byte | Meaning |
| --- | --- |
| 0 | kind of collision |
| 2 | values for the collision |
| 3 | extra values |
| 4 | solidity: 1 solid, 2 solid on top, 3 solid below, 0x21 and 0x22 slopes |
| 5 | ground: 1 ice, 2 snow, 4 sand, 5 grass |

## Open questions and notes

- The size of the picture, the layout file and the order of the bytes come from Puzzle-Miyamoto. The site describes only the tables.
- Puzzle-Miyamoto calls byte 4 of an object unused. It doesn't name the first byte of a tile in the layout file.

## Sources

- Date: no source
- [Tileset](https://nintendo-formats.com/games/nsmbu/tileset.html)
- [`puzzle.py`](https://github.com/aboood40091/Puzzle-Miyamoto/blob/1120273a27f9b858b3165942103cc9e4170b8fb6/puzzle.py)
