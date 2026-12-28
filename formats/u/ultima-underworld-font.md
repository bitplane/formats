---
id: ultima-underworld-font
name: "Ultima Underworld font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["sys"]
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

# Ultima Underworld font

The bitmap fonts of the Ultima Underworld games, in files such as `font5x6p.sys`. All letters take the same space in the file, and each has its own width behind it.

## How to recognise it

The first number is 1. The size of the file minus 12 can be divided by the number at offset 2 plus 1.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Underworld Adventures](https://github.com/vividos/UnderworldAdventures) | a new engine for the games, loads the fonts |
| [uw-engine](https://github.com/khedoros/uw-engine) | shows a font and writes it as BDF |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Ultima Underworld formats](https://github.com/vividos/UnderworldAdventures/blob/3a59bbcfeb0b4daf92b4987a861a715477ef2490/uwadv/docs/uw-formats.txt), chapter 3.5
- uw-engine, [`uwfont.cpp`](https://github.com/khedoros/uw-engine/blob/3ddd6052ac7725104ed237f4034798fb4702fc11/uwfont.cpp), and Underworld Adventures, [`FontLoader.cpp`](https://github.com/vividos/UnderworldAdventures/blob/3a59bbcfeb0b4daf92b4987a861a715477ef2490/uwadv/source/import/FontLoader.cpp): two readers that agree

## Samples

The demo linked below has `DATA/FONT4X5P.SYS`, `FONT5X6I.SYS`, `FONT5X6P.SYS`, `FONTBIG.SYS` and `FONTBUTN.SYS`.

## Original software

- [Ultima Underworld: The Stygian Abyss, demo](https://archive.org/details/UltimaUnderworldTheStygianAbyssDemo): for DOS
- [Ultima Underworld: The Stygian Abyss](https://archive.org/details/003525-UltimaUnderworldTheStygianAbyss): the full first game
- [Ultima Underworld II: Labyrinth of Worlds](https://archive.org/details/msdos_Ultima_Underworld_2_-_Labyrinth_of_Worlds_1993): the second game

None of them was opened for this page.

## Related formats

- [Ultima Underworld texture file](../u/ultima-underworld-tr.md): the textures of the same games

## Technical specification

Six numbers of 2 bytes, low byte first:

| Offset | Meaning |
|---|---|
| 0x00 | 1 |
| 0x02 | size of a letter in bytes |
| 0x04 | width of the space, in pixels |
| 0x06 | height, in pixels |
| 0x08 | bytes in a row |
| 0x0A | largest width, in pixels |

The letters begin at 12. Each has its pixels, one bit for a pixel, highest bit first, with every row filled up to whole bytes, and then one byte with its width in pixels. The number of letters is (size of the file − 12) ÷ (size of a letter + 1).

## Open questions and notes

- Some letters are wider than the largest width in the header says, at least in `fontbig.sys` and `font5x6p.sys`. uw-engine corrects the number, and the other engine rounds it up to whole bytes.
- The files don't say which character a letter stands for. uw-engine numbers them from 0 as character codes.

## Sources

- Date: <https://en.wikipedia.org/wiki/Ultima_Underworld:_The_Stygian_Abyss>
- [Ultima Underworld formats](https://github.com/vividos/UnderworldAdventures/blob/3a59bbcfeb0b4daf92b4987a861a715477ef2490/uwadv/docs/uw-formats.txt)
- [`uwfont.cpp`](https://github.com/khedoros/uw-engine/blob/3ddd6052ac7725104ed237f4034798fb4702fc11/uwfont.cpp)
- [`FontLoader.cpp`](https://github.com/vividos/UnderworldAdventures/blob/3a59bbcfeb0b4daf92b4987a861a715477ef2490/uwadv/source/import/FontLoader.cpp)
- Date and maker: <https://en.wikipedia.org/wiki/Ultima_Underworld:_The_Stygian_Abyss>
