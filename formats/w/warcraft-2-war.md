---
id: warcraft-2-war
name: "Warcraft II archive (WAR)"
also_known_as: ["maindat.war", "Warcraft II tileset"]
kinds: ["document, catalogue or container", "game graphics, sprite or bitmap font"]
extensions: ["war"]
mime_types: []
platforms: ["DOS", "Windows", "Classic Mac OS"]
developers: ["Blizzard Entertainment"]
first_released: "<=1995"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
---

# Warcraft II archive (WAR)

The archives of Warcraft II, such as `maindat.war`. They hold the ground, figures, buttons, pictures, pointers and letters of the game. The entries have no names and no mark for their kind; a program needs a list of what each number is.

## How to recognise it

The first four bytes are the number 0x19 (25), low byte first.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Wargus](https://github.com/Wargus/wargus) (`wartool`) | takes all graphics out as PNG for its own version of the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`wartool.cpp`](https://github.com/Wargus/wargus/blob/24672aed09c5732f555fad4d52f24ce6f050ae32/wartool.cpp) of Wargus: the archive, the packing and every kind of picture

## Samples

From the demo of 1996:

- [`demodata/strdat.war`](https://archive.org/download/WarcraftIiTidesOfDarknessDemo/war2sw108.zip/demodata%2Fstrdat.war) (54,391 bytes)
- [`demodata/rezdat.war`](https://archive.org/download/WarcraftIiTidesOfDarknessDemo/war2sw108.zip/demodata%2Frezdat.war) (2,374,055 bytes)
- [`demodata/maindat.war`](https://archive.org/download/WarcraftIiTidesOfDarknessDemo/war2sw108.zip/demodata%2Fmaindat.war) (4,360,157 bytes)
- [`demodata/snddat.war`](https://archive.org/download/WarcraftIiTidesOfDarknessDemo/war2sw108.zip/demodata%2Fsnddat.war) (10,308,758 bytes)

## Original software

- [Warcraft II: Tides of Darkness, demo](https://archive.org/details/WarcraftIiTidesOfDarknessDemo), Blizzard Entertainment, 1996, DOS
- [Warcraft II: Tides of Darkness](https://archive.org/details/msdos_Warcraft_II_-_Tides_of_Darkness_1995), 1995, DOS

## Related formats

- [Blizzard sprite (GRP)](../b/blizzard-grp.md): the figures inside
- [StarCraft font (FNT)](../s/starcraft-fnt.md): letters of the later game, packed the same way
- [StarCraft terrain tiles (CV5, VX4, VR4 and WPE)](../s/starcraft-terrain-tiles.md): the later tileset

## Technical specification

Numbers have the low byte first.

### Archive

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 0x19 |
| 4 | 2 | number of entries |
| 6 | 2 | number of the archive; Wargus tells the files apart by it |
| 8 | 4 each | place of each entry |

An entry starts with 4 bytes. The low 24 bits are the unpacked length. The high 8 bits are 0x20 for packed data and 0 for data that isn't packed.

Packed data is an LZSS stream. A flag byte is used from the lowest bit up: 1 means that one byte follows as it is, 0 means a copy. A copy is a 2-byte number, low byte first. The low 12 bits are the place in a window of 4,096 bytes, and the high 4 bits plus 3 are the length. The place counts from the start of the window, not back from the present place. The window starts filled with 0 and writing starts at place 0. It ends when the unpacked length is reached.

### Kinds of entry

**Palette**: 768 bytes, red, green, blue from 0 to 63.

**Ground**, three entries besides the palette:

- the pieces: 8 × 8 pixels, 64 bytes each
- the tiles: 32 bytes each, for 4 × 4 pieces. In each 2-byte number, bit 0 turns the piece upside down, bit 1 mirrors it left to right, and bits 2–15 are the number of the piece
- the groups: 42 bytes each, of which Wargus uses the first 16 numbers of 2 bytes as tile numbers

The first 16 tiles, for the fog of war, work in another way: they are bare pictures of 32 × 32 pixels at the start of the pieces.

**Figures**: see [Blizzard sprite (GRP)](../b/blizzard-grp.md), both kinds.

**Picture**: 2 bytes width, 2 bytes height, then one byte for each pixel, rows from the top.

**Pointer**: four 2-byte numbers, x and y of the point that clicks, width and height; then the pixels. Colour 0 is clear.

**Letters**: the same layout as the [letters of StarCraft](../s/starcraft-fnt.md). Wargus takes the fifth byte as a part of the name `FONT `; it is the number 32, the first character. Wargus then reads one letter less than the file has, except in the Russian version, where its source mentions the missing last letter.

## Open questions and notes

None recorded yet.

## Sources

- <https://en.wikipedia.org/wiki/Warcraft_II:_Tides_of_Darkness>: year of the game
- [`wartool.cpp`](https://github.com/Wargus/wargus/blob/24672aed09c5732f555fad4d52f24ce6f050ae32/wartool.cpp)
