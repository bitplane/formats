---
id: settlers-2-font
name: "The Settlers II font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["DOS"]
developers: ["Blue Byte"]
first_released: "<=1996"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# The Settlers II font

The letters of The Settlers II. A font is a list of small pictures of the kind that the game uses for things in the colour of a player, so a text can be shown in any player's colour. `FONT14.FNT` is a font on its own, and other fonts are inside `RESOURCE.DAT`.

## How to recognise it

In these files each item has a number in front that says what it is, and 3 is a font. A stand-alone font starts with `03 00`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [libsiedler2](https://github.com/Return-To-The-Roots/libsiedler2) | the library of a new engine for the game, reads and writes fonts |
| [Robigo](https://github.com/WelshProgrammer/RobigoEngine) | another new engine, written in Rust |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- libsiedler2, [`ArchivItem_Font.cpp`](https://github.com/Return-To-The-Roots/libsiedler2/blob/62d848dfcfc9d6be715953377b838ac24f995106/src/ArchivItem_Font.cpp)
- Robigo, [LST archives and their items](https://github.com/WelshProgrammer/RobigoEngine/blob/a6c17d13c4c20cc8e3eb300ba88cfc84e5154d64/docs/formats/lst.md), chapters "Type 3" and "Type 4"

## Samples

- `FONT14.FNT` (16,315 bytes) in `SETTLER2/DATA/IO` of [The Gold Edition](https://archive.org/details/msdos_Settlers_II_The_Gold_Edition_1997)

## Original software

- [The Settlers II: The Gold Edition](https://archive.org/details/msdos_Settlers_II_The_Gold_Edition_1997), DOS, 1997, the full game
- [The Settlers II, demo 1.02](https://archive.org/details/settlers-fr), DOS, 1996, in French; its fonts were not looked for

## Related formats

- [BOB figures (The Settlers II)](../s/settlers-2-bob.md): the walking people of the game, packed in the same way

## Technical specification

Numbers have the low byte first. After the 2 bytes `03 00`:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | dx |
| 1 | 1 | dy, the height of a line |
| 2 | | the characters 32 to 255 |

Each character is a number of 2 bytes, and 0 means that there is none. If it is 4, a picture follows:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 × 2 | x and y of the fixed point, with sign |
| 4 | 4 | 0 |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 2 | 1 |
| 14 | 4 | size of the data |
| 18 | | data |

The data starts with 2 bytes for each row: the place of the row, counted from the start of the data. A row is a list of commands and ends when it has the full width. The top two bits of a command say what to do, the low six bits are a count:

| Top bits | Then follow | Pixels |
|---|---|---|
| 00 | nothing | so many transparent ones |
| 01 | so many bytes | each byte is a colour of the palette |
| 10 | 1 byte | so many in the player's colour, in the shade given: 0 bright to 3 dark |
| 11 | 1 byte | so many in this colour of the palette |

**Newer fonts.** If dx and dy are both 255, the font has any number of characters. This is an addition of libsiedler2, not of the game: the highest code plus 1 (4 bytes), the true dx and dy, then the characters from 32 on.

## Open questions and notes

- The game uses dy as the height of a line, and it never uses dx, according to Robigo. In the three fonts of the game, dx is a little smaller than dy and fits no letter.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Settlers_II>
- libsiedler2, [`ArchivItem_Font.cpp`](https://github.com/Return-To-The-Roots/libsiedler2/blob/62d848dfcfc9d6be715953377b838ac24f995106/src/ArchivItem_Font.cpp)
- Robigo, [LST archives and their items](https://github.com/WelshProgrammer/RobigoEngine/blob/a6c17d13c4c20cc8e3eb300ba88cfc84e5154d64/docs/formats/lst.md)
