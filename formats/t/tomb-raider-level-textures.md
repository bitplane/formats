---
id: tomb-raider-level-textures
name: "Tomb Raider level textures"
also_known_as: ["textile"]
kinds: ["texture", "game graphics, sprite or bitmap font"]
extensions: ["phd", "tub", "tr2", "tr4", "trc"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Core Design"]
first_released: "<=1996"
date_basis: "sourced limit: the year of the first game"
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

# Tomb Raider level textures

The pictures inside the level files of the first five Tomb Raider games for the PC. All walls, figures and sprites of a level are cut from large squares of 256x256 pixels, which the documents call textiles.

## How to recognise it

The first 4 bytes, as a number with the low byte first:

| Number | Game |
|---|---|
| 0x00000020 | Tomb Raider and Unfinished Business |
| 0x0000002D | Tomb Raider II |
| 0xFF080038, 0xFF180038 | Tomb Raider III |
| 0x00345254 | Tomb Raider: The Last Revelation, Tomb Raider Chronicles; the ending tells which |
| 0x63345254 | demo of The Last Revelation |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [OpenTomb](https://github.com/opentomb/OpenTomb) | a new engine for the games, loads the levels |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TRosettaStone 3](https://opentomb.github.io/TRosettaStone3/trosettastone.html): the level files as a whole; chapters "Textures" and "Entire level File Formats" for the pictures
- OpenTomb, [`l_tr1.cpp`](https://github.com/opentomb/OpenTomb/blob/ae7e07af766a48c7e5b5f2d6e14a5fa64e37e20c/src/vt/l_tr1.cpp), [`l_tr2.cpp`](https://github.com/opentomb/OpenTomb/blob/ae7e07af766a48c7e5b5f2d6e14a5fa64e37e20c/src/vt/l_tr2.cpp), [`l_tr4.cpp`](https://github.com/opentomb/OpenTomb/blob/ae7e07af766a48c7e5b5f2d6e14a5fa64e37e20c/src/vt/l_tr4.cpp) and [`l_tr5.cpp`](https://github.com/opentomb/OpenTomb/blob/ae7e07af766a48c7e5b5f2d6e14a5fa64e37e20c/src/vt/l_tr5.cpp)

## Samples

The demo of the second game, linked below, has `data/BOAT.TR2` (3,503,828 bytes) and `data/title.tr2` (611,892 bytes).

## Original software

- [Tomb Raider II, demo](https://archive.org/details/TOMBRAI2): 1997, with two level files
- [Tomb Raider II](https://archive.org/details/TombRaiderIIStarringLaraCroftBySoldOutSoftware): the full game
- [Tomb Raider Chronicles, demo](https://archive.org/details/trtlt_tr5_demo): 2000, the fifth game

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. A square is 256 rows of 256 pixels, in one of three kinds:

| Kind | Bytes for a square | Pixel |
|---|---|---|
| 8 bits | 65,536 | colour in the palette |
| 16 bits | 131,072 | from the highest bit: 1 for solid, then 5 bits each of red, green and blue |
| 32 bits | 262,144 | blue, green, red, and a byte for the opacity |

**First game:** after the version, the number of squares (4 bytes) and the squares with 8 bits. The palette is far behind, after the table of 32 × 256 shades that follows the list of things in the level. In the demos it stands before the list of cameras.

**Second and third game:** after the version, the palette of 256 × 3 bytes, a second palette of 256 × 4 bytes for faces of one colour, the number of squares, all squares with 8 bits, and then the same squares with 16 bits.

**The Last Revelation:** after the version, three numbers of 2 bytes: squares for the rooms, for the things, and for surfaces with bumps. Then come three parts, each with its size unpacked (4 bytes), its size packed (4) and the packed data (zlib): all squares with 32 bits, the same with 16 bits, and 2 more with 32 bits. The rest of the level follows, packed too.

**Chronicles** is the same with 3 squares in the third part. After that come 32 bytes with other settings, and the rest of the level isn't packed.

**Palette:** red, green and blue. In the second one, a fourth byte is unused.

**Sprites** are parts of the squares. An entry has 16 bytes, all numbers 2 bytes long except the second and third, which have 1: number of the square, left edge, top edge, width × 256 + 255, height × 256 + 255, and the four sides in the units of the game's world. In the last two games the edges aren't used, and the sizes are (width − 1) × 256 and (height − 1) × 256.

## Open questions and notes

- TRosettaStone gives the colours of the palette as 0 to 255. OpenTomb takes them as 6 bits and multiplies them by 4.
- TRosettaStone says that the fourth byte of a pixel with 32 bits is unused. OpenTomb keeps it as opacity.
- The versions for consoles are different and not described here.

## Sources

- Date: <https://en.wikipedia.org/wiki/Tomb_Raider_(1996_video_game)>
- [TRosettaStone 3](https://opentomb.github.io/TRosettaStone3/trosettastone.html)
- [`l_tr1.cpp`](https://github.com/opentomb/OpenTomb/blob/ae7e07af766a48c7e5b5f2d6e14a5fa64e37e20c/src/vt/l_tr1.cpp)
- [`l_tr2.cpp`](https://github.com/opentomb/OpenTomb/blob/ae7e07af766a48c7e5b5f2d6e14a5fa64e37e20c/src/vt/l_tr2.cpp)
- [`l_tr4.cpp`](https://github.com/opentomb/OpenTomb/blob/ae7e07af766a48c7e5b5f2d6e14a5fa64e37e20c/src/vt/l_tr4.cpp)
- [`l_tr5.cpp`](https://github.com/opentomb/OpenTomb/blob/ae7e07af766a48c7e5b5f2d6e14a5fa64e37e20c/src/vt/l_tr5.cpp)
- Date and maker: <https://en.wikipedia.org/wiki/Tomb_Raider_(1996_video_game)>
