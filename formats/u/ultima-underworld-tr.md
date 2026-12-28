---
id: ultima-underworld-tr
name: "Ultima Underworld texture file"
also_known_as: []
kinds: ["texture"]
extensions: ["tr"]
mime_types: []
platforms: ["DOS"]
developers: ["Blue Sky Productions"]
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
needs: ["date"]
---

# Ultima Underworld texture file

The wall and floor textures of the two Ultima Underworld games. One file holds all textures of one kind and one size. They are square and use the first palette of the game.

## How to recognise it

The first byte is 2, and the second is the size of the textures. The names are `fXX.tr` for floors and `wXX.tr` for walls, with the size in the place of XX.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Underworld Adventures](https://github.com/vividos/UnderworldAdventures) | a new engine for the games, loads the textures |
| [uw-engine](https://github.com/khedoros/uw-engine) | another new engine, with a small viewer for these files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Ultima Underworld formats](https://github.com/vividos/UnderworldAdventures/blob/3a59bbcfeb0b4daf92b4987a861a715477ef2490/uwadv/docs/uw-formats.txt), chapters 3.1 and 3.4
- uw-engine, [`texfile.cpp`](https://github.com/khedoros/uw-engine/blob/3ddd6052ac7725104ed237f4034798fb4702fc11/texfile.cpp)

## Samples

The demo linked below has `DATA/DF16.TR`, `DF32.TR`, `DW16.TR` and `DW64.TR`.

## Original software

- [Ultima Underworld: The Stygian Abyss, demo](https://archive.org/details/UltimaUnderworldTheStygianAbyssDemo): for DOS
- [Ultima Underworld: The Stygian Abyss](https://archive.org/details/003525-UltimaUnderworldTheStygianAbyss): the full first game
- [Ultima Underworld II: Labyrinth of Worlds](https://archive.org/details/msdos_Ultima_Underworld_2_-_Labyrinth_of_Worlds_1993): the second game

None of them was opened for this page.

## Related formats

- [Ultima Underworld creature animation](../u/ultima-underworld-critter.md): the creatures of the same games
- [Ultima Underworld font](../u/ultima-underworld-font.md): the letters

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 1 | 2 |
| 0x01 | 1 | width and height |
| 0x02 | 2 | number of textures |
| 0x04 | 4 each | places of the textures |

A texture is a byte for each pixel, row by row. The palette is the first one of `pals.dat`, which holds palettes of 256 colours with red, green and blue from 0 to 63. Colour 0 is clear.

The game moves some colours round to make lava and water flow: in the first game colours 16 to 23 and 48 to 63, in the second 3 to 10 and 224 to 239.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Ultima_Underworld:_The_Stygian_Abyss>
- [Ultima Underworld formats](https://github.com/vividos/UnderworldAdventures/blob/3a59bbcfeb0b4daf92b4987a861a715477ef2490/uwadv/docs/uw-formats.txt)
- [`texfile.cpp`](https://github.com/khedoros/uw-engine/blob/3ddd6052ac7725104ed237f4034798fb4702fc11/texfile.cpp)
- Date and maker: <https://en.wikipedia.org/wiki/Ultima_Underworld:_The_Stygian_Abyss>
