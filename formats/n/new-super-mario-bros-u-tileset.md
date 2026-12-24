---
id: new-super-mario-bros-u-tileset
name: "New Super Mario Bros. U tileset"
also_known_as: ["NSMBU tileset"]
kinds: ["texture", "catalogue or container"]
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
opened_by: "none known"
status: researched
needs: ["date", "samples", "software that opens it"]
---

# New Super Mario Bros. U tileset

The building blocks of the levels in New Super Mario Bros. U: a picture with all tiles, a normal map, and tables that tell how the tiles behave and join to objects.

## How to recognise it

`SARC` at the start, or `Yaz0` for the files in the folder `unit`, which are packed. Inside are the folders `BG_chk`, `BG_tex` and `BG_unt`.

## Versions and variants

- Sets for `Pa0` have six more pictures for animated tiles

## What opens it

None known.

## Documentation

- Nintendo File Formats, [Tileset](https://nintendo-formats.com/games/nsmbu/tileset.html)

## Samples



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

Animated tiles in sets for `Pa0`: `belt_conveyor_anime.gtx`, `block_anime.gtx`, `block_anime_L.gtx`, `hatena_anime.gtx`, `hatena_anime_L.gtx` and `tuka_coin_anime.gtx`.

An entry in the list of objects:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 2 | place of the object in the layout file |
| 2 | 1 | width in tiles |
| 3 | 1 | height in tiles |
| 4 | 2 | random choice: 0xXY |

Y is the number of tiles to choose from at random. X forbids equal neighbours: 0 no limit, 1 left and right, 2 above and below, 3 all sides.

An entry in the behaviour file is written as `....AA.BCCDDEEEE`, one sign for half a byte: A kind of ground, B solidity, C extra values, D values for the collision, E kind of collision (for example 1 rails, 3 coin, 6 brick block, 16 pipe).

## Open questions and notes

- The description doesn't tell the byte order, the size of a tile in the picture or the codes of the layout file.
- This rests on one description. No search for a second one was made.

## Sources

- Date: no source
- [Tileset](https://nintendo-formats.com/games/nsmbu/tileset.html)
