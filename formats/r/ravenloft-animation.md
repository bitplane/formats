---
id: ravenloft-animation
name: "Ravenloft animation (ANM)"
also_known_as: []
kinds: ["animation"]
extensions: ["anm"]
mime_types: []
platforms: ["DOS"]
developers: ["DreamForge Intertainment"]
first_released: "1994"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Ravenloft animation (ANM)

Films without sound from the game Ravenloft: Strahd's Possession. A picture has 320 × 400 pixels in 256 colours. The pixels are twice as wide as they are high.

## How to recognise it

There is no mark. The files are named `CINE` and two digits. TrID's list describes the first palette of the files it knows.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [na_game_tool](https://nihav.org/game_tool.html) (Rust) | converts the films to AVI; blocks of kind 4 are not done |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from the maker.

- [na_game_tool](https://nihav.org/game_tool.html) 0.6.0: `src/input/decoders/raven.rs`, source of a reader

## Samples

The files are part of the game.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From the source of na_game_tool. Numbers have the low byte first.

The file begins with the number of pictures (2 bytes) and a number that isn't known (2 bytes). Each picture begins with the number of its blocks (2 bytes). A block has its kind (2 bytes), the length of its data (4 bytes), and the data.

| Kind | Meaning |
|---|---|
| 0 | palette: red, green and blue from 0 to 63, from colour 0 on |
| 1 | clear the picture and set all colours to black |
| 2 | a whole picture |
| 3 | changes to the picture before |
| 4 | changes that are used again: how often (2 bytes) and where they are (4 bytes) |
| 5, 6, 7, 9 | orders with one or two numbers of 2 bytes; not known |
| 8 | a picture of 320 × 256 pixels |

**Kind 2.** Row after row from the top. After a code of 0 to 127, (code + 1) pixels follow. After a higher code, the next byte is repeated (257 − code) times.

**Kind 3.** The changes go by columns. The first number (2 bytes) says how many columns change. Each column has:

- how many columns to go to the right (2 bytes), from the left edge or from the last column
- the number of pieces (2 bytes)
- for each piece, how many rows to go down (2 bytes), from the top or from the end of the last piece; the number of pixels (2 bytes); and the pixels

**Kind 8.** Four parts of 20,480 bytes. The first has the pixels 0, 4, 8 and so on of each row, the second has 1, 5, 9 and so on. The picture begins 51 rows below the top.

## Open questions and notes

The file doesn't say how fast the film runs. na_game_tool takes 10 pictures in a second. Its author hasn't tested kind 4.

## Sources

- [TrID's list](https://mark0.net/soft-trid-deflist.html): the name; its bytes agree with this layout
- Date: <https://en.wikipedia.org/wiki/Ravenloft:_Strahd's_Possession>
- [na_game_tool](https://nihav.org/game_tool.html)
