---
id: sierra-gal-picture
name: "Sierra GAL picture"
also_known_as: ["Game Adaptation Language picture", "early King's Quest picture"]
kinds: ["vector", "game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["DOS", "Apple II"]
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

# Sierra GAL picture

The room pictures of the first King's Quest, in the versions that start the computer from their own disk. ScummVM says Sierra called the system "Game Adaptation Language". The later AGI pictures grew out of this format. They look much alike, but the command bytes mean different things, and the lines are drawn in another way.

## How to recognise it

The pictures are not separate files. They are inside the disk of the game. In the version for the PC each one directly follows the script of its room. A picture has no signature and ends with `FF`. A room without a picture has only that byte.

## Versions and variants

ScummVM reads the self-starting versions for the PC and PCjr, and the one for the Apple II. All use the same commands.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | draws the pictures while the game runs |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found apart from ScummVM's source: [`picture_gal.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agi/picture_gal.cpp), [`picture.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agi/picture.cpp) for the parameters, and [`loader_gal.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agi/loader_gal.cpp) for the place on the PC disk. One search found a tool for the scripts of these games, but no other description of the pictures.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Sierra AGI picture](../s/sierra-agi-picture.md): what followed
- [Troll's Tale picture](../t/trolls-tale-picture.md) and [Winnie the Pooh and Mickey's Space Adventure picture](../w/winnie-the-pooh-picture.md): relatives in other games of Sierra

## Technical specification

The drawing area is 160 × 168, with a visible screen and a priority screen. At the start the visible screen has colour 15 to draw with, the priority screen 1, and the priority screen is the current one.

A command is a byte from `F0` up, and its parameters are lower bytes that go on until the next command. A point is x, then y.

| Command | Meaning |
|---|---|
| `F0` | switch the current screen between visible and priority |
| `F1` | set the colour, one byte |
| `F2` | set the priority, one byte |
| `F3` | set both, two bytes |
| `F4` | corners on both screens: a first point, then y, x, y, x … |
| `F5` | corners on both screens, starting with x |
| `F6` | lines from point to point on both screens |
| `F7` | short lines on both screens: a first point, then a byte for each step, with x in the high and y in the low 4 bits. The top bit of each half is the sign |
| `F8`–`FB` | the same four, only on the current screen |
| `FC` | set colour and priority, then fill both screens from each point |
| `FD` | set the priority, then fill the priority screen |
| `FE` | set the colour, then fill the visible screen |
| `FF` | end |

Both screens are empty at the start: colour 15, priority 1. A fill takes the pixels next to each other that still have colour 15, looks left, right, up and down, and does nothing if its own colour is 15. `FC` goes by the colour alone. `FD` takes the pixels of priority 4 in ScummVM. That looks like a slip, because the priority screen starts with 1.

Before each room picture the game draws a black frame around the whole area, with colour and priority 0. Fills need it to stop at the edge. In AGI pictures the frame became part of each picture.

Lines: take the longer of the two directions and go along it pixel by pixel. For step *i* the other direction moves by *i* × short ÷ long, rounded up when twice the remainder is more than the long side. Fills depend on this rounding.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/King%27s_Quest_I> (the game came out in 1984)
- [`picture_gal.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agi/picture_gal.cpp)
- [`picture.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agi/picture.cpp)
- [`loader_gal.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agi/loader_gal.cpp)
