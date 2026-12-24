---
id: winnie-the-pooh-picture
name: "Winnie the Pooh and Mickey's Space Adventure picture"
also_known_as: ["PreAGI picture"]
kinds: ["vector", "game graphics, sprite or bitmap font"]
extensions: ["pic", "ooo"]
mime_types: []
platforms: ["DOS", "Amiga", "Apple II", "Commodore 64", "TRS-80 Color Computer"]
developers: ["Sierra On-Line"]
first_released: "<=1984"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Winnie the Pooh and Mickey's Space Adventure picture

The pictures in two games for children by Sierra On-Line, Winnie the Pooh in the Hundred Acre Wood and Mickey's Space Adventure. They are lists of lines, fills and round brush strokes, a relative of the pictures in Sierra's AGI games. A picture can be drawn on top of another at any place, which is how things appear in a room.

## How to recognise it

There is no signature. A picture ends with `FF`. In Mickey's Space Adventure on DOS the rooms are files named with a number and `.pic`, and things are files in the folder `obj` with the ending `.ooo`. In Winnie the Pooh the picture is a part of the file of a room or an object. Only its logo and title pictures are files of their own.

## Versions and variants

| Variant | Where |
|---|---|
| commands from `F0` | both games on DOS, and Winnie the Pooh on the Amiga |
| commands from `E0` | Winnie the Pooh on the Apple II, Commodore 64 and TRS-80 Color Computer |

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | draws the DOS and Amiga pictures while a game runs. Its support for the other versions is not finished: colours and some lines are wrong |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found apart from ScummVM's source: [`picture_mickey_winnie.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agi/preagi/picture_mickey_winnie.cpp), [`picture.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agi/picture.cpp), [`winnie.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agi/preagi/winnie.cpp) and [`mickey.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agi/preagi/mickey.cpp).

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Sierra AGI picture](../s/sierra-agi-picture.md) and [Sierra GAL picture](../s/sierra-gal-picture.md)
- [Troll's Tale picture](../t/trolls-tale-picture.md)

## Technical specification

The drawing area is 140 × 159. There is only a visible screen, with no priorities. On DOS and the Amiga, x is cut to 139 and y to 159, and a fill that starts at 159 starts at 158 instead. The pictures count on this.

Parameters are bytes below the lowest command, and go on until the next command. A point is x, then y.

| DOS, Amiga | Apple II, C64, CoCo | Meaning |
|---|---|---|
| `F0` + colour | `F0`–`FE`, colour in the low 4 bits | set the colour. On DOS and the Amiga it also turns drawing on |
| | `E5` | turn drawing on |
| `F1` | | turn drawing off. Fills still work. ScummVM notes that the full effect is not known |
| `F4` | `E1` | corners: a first point, then y, x, y, x … |
| `F5` | `E0` | corners, starting with x |
| `F6` | `E3` | lines from point to point |
| `F7` | `E2` | short lines: a first point, then a byte for each step, x in the high and y in the low 4 bits. The top bit of each half is the sign |
| `F8` | `E4` + colour | fill from each point |
| `F9` + size | `E6` + size | a filled circle at each point, with this radius, at most 12 |
| `FF` | `FF` | end |

The first colour is 15 on DOS and the Amiga, 0 elsewhere. The picture is colour 15 all over at the start. A fill takes the pixels next to each other that still have colour 15, looks left, right, up and down, and does nothing if its own colour is 15. Lines are those of [Sierra AGI pictures](../s/sierra-agi-picture.md).

A circle is made of columns. Each reaches as far up as down from the middle row. This is how far, from the outermost column to the middle one, for each radius; the other side is the same:

| Radius | Reach of the columns |
|---|---|
| 0 | 0 |
| 1 | 1, 1 |
| 2 | 1, 2, 2 |
| 3 | 1, 2, 3, 3 |
| 4 | 2, 3, 4, 4, 4 |
| 5 | 2, 3, 4, 5, 5, 5 |
| 6 | 2, 4, 5, 5, 6, 6, 6 |
| 7 | 2, 4, 5, 6, 6, 7, 7, 7 |
| 8 | 2, 4, 6, 6, 7, 7, 8, 8, 8 |
| 9 | 3, 5, 6, 7, 8, 8, 8, 9, 9, 9 |
| 10 | 4, 5, 6, 7, 8, 9, 9, 10, 10, 10, 10 |
| 11 | 3, 5, 7, 8, 9, 9, 10, 10, 11, 11, 11, 11 |
| 12 | 3, 6, 7, 8, 9, 10, 10, 11, 11, 12, 12, 12, 12 |

In Winnie the Pooh the header of a room gives the place of the picture in two bytes at offset 2. For an object it is the last field of the header. Both are counted from the address the file is loaded to. In ScummVM it is `5400` for rooms and `0800` for objects (hexadecimal) on DOS, and 0 on the Amiga and the CoCo. The numbers are big-endian on the Amiga and little-endian on DOS.

The crystals of Mickey's Space Adventure move by drawing one more command of the same picture each time, until all 14 are shown.

## Open questions and notes

- A comment in ScummVM speaks of up to 17 sizes of circle. Its table has 13.

## Sources

- Date: <https://en.wikipedia.org/wiki/Winnie_the_Pooh_in_the_Hundred_Acre_Wood> and <https://en.wikipedia.org/wiki/Mickey%27s_Space_Adventure> (both came out in 1984)
- [`picture_mickey_winnie.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agi/preagi/picture_mickey_winnie.cpp)
- [`picture.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agi/picture.cpp)
- [`winnie.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agi/preagi/winnie.cpp)
- [`mickey.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agi/preagi/mickey.cpp)
