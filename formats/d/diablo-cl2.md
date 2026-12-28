---
id: diablo-cl2
name: "Diablo CL2 graphics"
also_known_as: ["CL2"]
kinds: ["animation", "game graphics, sprite or bitmap font"]
extensions: ["cl2"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["Blizzard North"]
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

# Diablo CL2 graphics

Animations from the first Diablo: players, monsters and missiles. It is like the CEL format of the same game, but it can also pack rows of equal pixels, and transparent runs may go over the end of a row.

## How to recognise it

There is no signature. A file with one group starts with the number of frames. A file with several groups starts with a list of offsets.

## Versions and variants

| Form | Start |
|---|---|
| one group | the group itself |
| several groups, for example one for each direction | an offset of 4 bytes for each group |

## What opens it

| Program | What it does |
|---|---|
| [DevilutionX](https://github.com/diasurgical/devilutionX/blob/9c2c9388771be059df9e2ffd4c8fae636cd26199/Source/utils/cl2_to_clx.cpp) | a free version of the game that reads the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [d1-file-formats, `CL2.md`](https://github.com/savagesteel/d1-file-formats/blob/e559ddea32cd8a887ccbf0b9cfda5494ce443604/PC-Mac/CL2.md): the format
- [d1-file-formats, `PAL.md`](https://github.com/savagesteel/d1-file-formats/blob/e559ddea32cd8a887ccbf0b9cfda5494ce443604/PC-Mac/PAL.md): the palette
- [DevilutionX, `cl2_to_clx.cpp`](https://github.com/diasurgical/devilutionX/blob/9c2c9388771be059df9e2ffd4c8fae636cd26199/Source/utils/cl2_to_clx.cpp) and [`clx_decode.hpp`](https://github.com/diasurgical/devilutionX/blob/9c2c9388771be059df9e2ffd4c8fae636cd26199/Source/utils/clx_decode.hpp): the reader and the control bytes

## Samples

None recorded yet.

## Original software

- [Diablo](https://archive.org/details/Diablo_Windows_95_CD-ROM_Blizzard_Entertainment_1996), the CD-ROM of December 1996, for Windows
- [Diablo, pre-release demo](https://archive.org/details/diablo-pre-release-demo), August 1996, for Windows
- [Diablo, demo](https://archive.org/details/Diablo_1020), 1996, for Windows
- [Diablo](https://archive.org/details/Blizzard_Diablo_Win95NT_Mac_2000_Eng), an edition of 2000, for Windows and Classic Mac OS

The files of the game stand inside its archive `DIABDAT.MPQ`.

## Related formats

[Diablo CEL graphics](../d/diablo-cel.md) is the simpler format of the same game.

## Technical specification

Numbers have the low byte first.

**A group** has the number of frames, n (4 bytes), then n + 1 offsets of 4 bytes. The last offset is the end of the last frame. All of them count from the start of the group.

**A frame** always starts with five numbers of 2 bytes: offsets from the start of the frame to the rows 0, 32, 64, 96 and 128. The first one is 10, and it is also the length of this table.

**Pixels.** The bottom row comes first. Each row goes from left to right.

| Control byte | Meaning |
|---|---|
| 0x01 to 0x7F | that many transparent pixels |
| 0x80 to 0xBE | one palette number follows. It is repeated 191 minus the control byte times |
| 0xBF to 0xFF | 256 minus the control byte gives the number of palette numbers that follow |

Transparent runs may go on into the next rows. The other runs end with the row.

**Width.** It isn't in the file. DevilutionX has the widths in its own code. It can also be found from the number of pixels between two offsets of the frame table, divided by 32.

The palette is a `.pal` file with 256 colours of 3 bytes: red, green, blue.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia, Diablo](https://en.wikipedia.org/wiki/Diablo_(video_game)): the game came out in January 1997. The format is at least as old
- [d1-file-formats, `CL2.md`](https://github.com/savagesteel/d1-file-formats/blob/e559ddea32cd8a887ccbf0b9cfda5494ce443604/PC-Mac/CL2.md)
- [d1-file-formats, `PAL.md`](https://github.com/savagesteel/d1-file-formats/blob/e559ddea32cd8a887ccbf0b9cfda5494ce443604/PC-Mac/PAL.md)
- [DevilutionX, `cl2_to_clx.cpp`](https://github.com/diasurgical/devilutionX/blob/9c2c9388771be059df9e2ffd4c8fae636cd26199/Source/utils/cl2_to_clx.cpp)
- [`clx_decode.hpp`](https://github.com/diasurgical/devilutionX/blob/9c2c9388771be059df9e2ffd4c8fae636cd26199/Source/utils/clx_decode.hpp)
