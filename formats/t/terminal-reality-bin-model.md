---
id: terminal-reality-bin-model
name: "Terminal Reality model (BIN)"
also_known_as: ["MTM BIN"]
kinds: ["3D model or scene", "animation"]
extensions: ["bin"]
mime_types: []
platforms: ["Windows"]
developers: ["Terminal Reality"]
first_released: "<=1996"
date_basis: "sourced limit: the year of the oldest of these games whose files the description covers"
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

# Terminal Reality model (BIN)

Models of trucks, aircraft and buildings in games by Terminal Reality: Monster Truck Madness 1 and 2, CART Precision Racing, Hellbender and Fly!. The same ending is used by files that control an animation; they only list the names of models to show one after another.

The textures have their own pages: [Terminal Reality RAW texture](../t/terminal-reality-raw.md) and [Terminal Reality TEX texture](../t/terminal-reality-tex.md).

## How to recognise it

The first number (4 bytes, low byte first) is 20 for a model and 32 for an animation. There is nothing else to rely on, and `.bin` is used by many other formats.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| BINedit | editor by Oliver Pieper, the author of the description |
| Game Extractor | shows the models |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Oliver Pieper, [Unofficial BIN File Format, version 1.1](http://www.viaregio.de/pieper/mtm_binformat.shtml), 1999
- Game Extractor: [Viewer_POD_BIN.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_POD_BIN.java)

## Samples

- [Monster Truck Madness 2, Beta 2](https://archive.org/details/mtm-2-beta-2): `POD` archives lie open on the disc, such as `TRUCK2.POD` (3,487,326 bytes) and `MAIN.POD` (5,217,409). The files of this format are inside such archives; these were not opened

## Original software

- [CART Precision Racing, demo](https://archive.org/details/CARTPrecisionRacing_1020), 1997, Windows
- [Hellbender, trial version](https://archive.org/details/HellTrial), 1996, Windows 95
- [Monster Truck Madness 2, Beta 2](https://archive.org/details/mtm-2-beta-2), 13 February 1998, Windows, disc image
- [Monster Truck Madness 2](https://archive.org/details/monster-truck-madness-2-pc), 1998, Windows, disc image

## Related formats

- [Terminal Reality RAW texture](../t/terminal-reality-raw.md), [Terminal Reality TEX texture](../t/terminal-reality-tex.md): textures of the same games

## Technical specification

All numbers are whole numbers of 4 bytes with sign, low byte first.

**Head of a model**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 20 |
| 4 | 4 | scale, 65,536 in Monster Truck Madness |
| 8 | 4 | not known, 2 |
| 12 | 4 | not known, 0 |
| 16 | 4 | number of corner points |

The corner points follow, 3 numbers each. The rest of the file is a list of blocks. Each begins with its kind.

| Kind | Contents |
|---|---|
| 0 | end of the file |
| 3 | a normal for each corner point, 3 numbers each (Monster Truck Madness 2) |
| 10 | colour for the next faces, 4 bytes; the order of the bytes is not certain |
| 13 | texture for the next faces: the number 0 and a name of 16 characters |
| 23 | 8 bytes, not known (Hellbender) |
| 29 | texture with several pictures: 6 numbers, among them the count and the delay between pictures (65,535 divided by the pictures per second), then names of 32 characters |
| 14, 17, 24, 41, 51, 52 | a face with texture |
| 25 | a face without texture |

Kind 24 is the most common face. In 17 the colour 0 is transparent (Monster Truck Madness 1). Kind 41 is shiny and 51 transparent in the second game.

**Face**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of corners, 3 or 4 |
| 4 | 12 | normal, 3 numbers, length 65,535 |
| 16 | 4 | product of the normal and the first corner point |

Then for each corner: index of the point, starting at 0, and in faces with texture also u and v. They run from 0 to 65,280; 0, 0 is the upper left corner of the picture.

**Animation:** the number 32, a 0, the number of steps, the delay (65,536 divided by the steps per second), two zeros, then names of 16 characters. All models of an animation must be alike but for the places of their corner points. The game moves smoothly from one to the next.

## Open questions and notes

- Game Extractor and the description agree on the structure. The program knows a kind 5 as well, which it skips.
- The description calls itself unofficial; the maker's own was not found.

## Sources

- Date: <https://en.wikipedia.org/wiki/Monster_Truck_Madness>
- [Unofficial BIN File Format, version 1.1](http://www.viaregio.de/pieper/mtm_binformat.shtml)
- [Viewer_POD_BIN.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_POD_BIN.java)
