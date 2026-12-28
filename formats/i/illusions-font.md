---
id: illusions-font
name: "Illusions engine font (Duckman)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["Windows"]
developers: ["Illusions Gaming Company"]
first_released: "<=1997"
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

# Illusions engine font (Duckman)

A font from the Windows adventure Duckman: The Graphic Adventures of a Private Dick (1997) and a Beavis and Butt-Head game by the same company. It is an entry in a file with many things, not a file of its own. Characters have 16-bit numbers.

## How to recognise it

There is no signature. The first number is the size of the entry.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM, [`fontresource.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/illusions/resources/fontresource.cpp) and [`screen.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/illusions/screen.cpp)

## Samples

- `DATA/DUCKMAN.GAM` (29,560,832 bytes) on the [disc of Duckman](https://archive.org/details/duckman-game-cd) is the file with many things. The font in it was not looked for

## Original software

- [Duckman: The Graphic Adventures of a Private Dick](https://archive.org/details/duckman-game-cd), Windows, 1997

It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. All places are counted from the start of the entry.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size |
| 4 | 2 | height of a letter |
| 6 | 2 | character to use if another is missing |
| 8 | 2 | colour number |
| 10 | 2 | distance from line to line |
| 12 | 2 | space between letters |
| 14 | 2 | number of ranges |
| 16 | 8 each | the ranges |

**Range:** first character, last character (2 bytes each), and the place of its list of letters (4 bytes). The list has last − first + 1 entries of 8 bytes: width (2), an unknown number (2), and the place of the pixels (4).

A pixel is a byte, by rows from the top, and the rows are as wide as the letter. 0 is clear.

## Open questions and notes

- This page rests on one reader, the one in ScummVM.

## Sources

- Date and maker: <https://en.wikipedia.org/wiki/Duckman:_The_Graphic_Adventures_of_a_Private_Dick>
- [`fontresource.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/illusions/resources/fontresource.cpp)
- [`screen.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/illusions/screen.cpp)
