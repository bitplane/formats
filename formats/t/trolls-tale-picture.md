---
id: trolls-tale-picture
name: "Troll's Tale picture"
also_known_as: []
kinds: ["vector", "game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["DOS"]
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

# Troll's Tale picture

The room pictures of Troll's Tale, a game by Sierra On-Line. Each one is a list of drawing commands: lines and fills, not pixels. It is a relative of the pictures in Sierra's AGI games, with fewer commands and its own fill rules.

## How to recognise it

The pictures are not separate files. In the version for the PC that starts from its own disk, they are inside the disk itself. A picture has no signature. According to ScummVM every one contains the byte `F0`, which does nothing, and it ends with `FF`.

## Versions and variants

ScummVM reads the self-starting PC version, in two disk images that differ slightly. It also lists a version started from DOS, but does not support it.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | draws the pictures while the game runs |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. [ScummVM's source](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agi/preagi/picture_troll.cpp) is used here. A search of public code found only copies of ScummVM, and no other description turned up.

## Samples

None recorded yet.

## Original software

- [Troll's Tale](https://archive.org/details/000398-TrollsTale), Sierra On-Line, 1984, DOS, image of the floppy disk. Changed copy: the page says that the copy protection was taken out; no unchanged copy was found

## Related formats

- [Winnie the Pooh and Mickey's Space Adventure picture](../w/winnie-the-pooh-picture.md), [Sierra GAL picture](../s/sierra-gal-picture.md) and [Sierra AGI picture](../s/sierra-agi-picture.md): pictures made of drawing commands in other games of Sierra

## Technical specification

The drawing area is 160 × 168. There are 16 colours, and an empty picture is white (15).

ScummVM first puts the game's data together from sectors of the disk. In that data a table at `0x3EF5` holds the places of 47 pictures, two bytes each, low byte first. The frame around the picture is one more picture, at `0x3EC2`.

A picture is a row of commands. A command is a byte from `F0` up, and its parameters are bytes below `F0`. Points are an x byte and a y byte.

| Command | Meaning |
|---|---|
| `F0` | nothing |
| `F1` | set the colour; one byte follows |
| `F3` | nothing, or the end of the picture: the game decides before it draws, which lets it show or hide a part |
| `F8` | line made of right angles, starting with a vertical part |
| `F9` | the same, starting with a horizontal part |
| `FA`, `FB` | straight lines from point to point; both do the same |
| `FE` | set the colour (one byte), then fill from each of the points that follow |
| `FF` | end of the picture |

In `F8` and `F9` every corner is stored with both x and y, though one of them never changes. Other AGI pictures store only the one that does.

Fills only spread over white. The frame has to be drawn first, because fills do not stop at the edge by themselves. Fills with white are ignored, except when the game draws the troll. The troll is one large picture laid over many rooms, so it follows other rules: its outlines are in colour 11, a white fill spreads until it meets that colour, and before each coloured fill the same spot is first filled with white.

There is no second picture for depth, as other AGI games have.

## Open questions and notes

- How the versions for other computers store their pictures was not looked into.

## Sources

- Date: the title screen says "Copyright 1984 Sierra On-Line Inc.", as copied in [ScummVM: `troll.h`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agi/preagi/troll.h)
- [ScummVM: `picture_troll.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agi/preagi/picture_troll.cpp)
- [ScummVM: `troll.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agi/preagi/troll.cpp)
- [ScummVM: `picture.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agi/picture.cpp), the commands it shares with other AGI games
- [ScummVM: `detection_tables.h`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agi/detection_tables.h), the versions of the game
