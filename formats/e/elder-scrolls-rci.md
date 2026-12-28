---
id: elder-scrolls-rci
name: "RCI pictures (The Elder Scrolls)"
also_known_as: ["Arena RCI", "Daggerfall RCI"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["rci"]
mime_types: []
platforms: ["DOS"]
developers: ["Bethesda Softworks"]
first_released: "<=1994"
date_basis: "sourced limit: the year of The Elder Scrolls: Arena"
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

# RCI pictures (The Elder Scrolls)

Pictures of equal size with 256 colours, one after the other, without any header. Arena (1994) and Daggerfall (1996), the first two games of The Elder Scrolls, have them. The file doesn't tell the size of a picture.

## How to recognise it

There is nothing in the file that shows what it is. The length can be divided by the size of one picture.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [OpenTESArena](https://github.com/afritz1/OpenTESArena) | a new engine for Arena |
| [Daggerfall Unity](https://github.com/Interkarma/daggerfall-unity) | a new engine for Daggerfall |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- OpenTESArena, [`RCIFile.cpp`](https://github.com/afritz1/OpenTESArena/blob/db340fcd27dd3725d924606015a5923f7391a94b/OpenTESArena/src/Assets/RCIFile.cpp) and [`RCIFile.h`](https://github.com/afritz1/OpenTESArena/blob/db340fcd27dd3725d924606015a5923f7391a94b/OpenTESArena/src/Assets/RCIFile.h): the files of Arena
- Daggerfall Unity, [`CifRciFile.cs`](https://github.com/Interkarma/daggerfall-unity/blob/509126a07fef1810df23238afc29442627b01064/Assets/Scripts/API/CifRciFile.cs): the files of Daggerfall

## Samples

- [Demo of Arena](https://archive.org/details/TheElderScrollsArena_1020): `LAVAANI.RCI`, `SPPARTS.RCI` and `WATERANI.RCI`
- [Demo of Daggerfall](https://archive.org/details/TheElderScrollsDaggerfall_1020): `ARENA2/BUTTONS.RCI`

## Original software

- [The Elder Scrolls: Arena, demo](https://archive.org/details/TheElderScrollsArena_1020), Bethesda Softworks, 1994, for DOS
- [The Elder Scrolls: Arena 1.06](https://archive.org/details/arena-106), the floppy version that the maker gives away, for DOS
- [The Elder Scrolls: Arena](https://archive.org/details/TheElderScrollsChapterOneArenaUSA), the CD-ROM
- [The Elder Scrolls II: Daggerfall, demo](https://archive.org/details/TheElderScrollsDaggerfall_1020), 1996, for DOS
- [The Elder Scrolls II: Daggerfall](https://archive.org/details/daggerfall_202001), 1996, for DOS

## Related formats

- [CIF pictures (The Elder Scrolls)](../e/elder-scrolls-cif.md): the same idea with a header for each picture
- [IMG picture (The Elder Scrolls)](../e/elder-scrolls-img.md): the single picture

## Technical specification

Each pixel is one byte, a number in a palette that is not in the file. The rows go from top to bottom. The number of pictures is the length of the file divided by width × height.

| Game | File | Size of a picture |
|---|---|---|
| Arena | all | 320 × 100 |
| Daggerfall | `CHLD00I0.RCI`, `TFAC00I0.RCI` | 64 × 64 |
| Daggerfall | `BUTTONS.RCI` | 32 × 16 |
| Daggerfall | `MPOP.RCI` | 17 × 17 |
| Daggerfall | `NOTE.RCI` | 44 × 9 |
| Daggerfall | `SPOP.RCI` | 22 × 22 |

`FACES.CIF` of Daggerfall is built the same way, with pictures of 64 × 64. Daggerfall Unity uses the palette `ART_PAL.COL`.

## Open questions and notes

- The Elder Scrolls wiki (UESP) also describes the format (not checked: the site refuses automated readers).

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Elder_Scrolls:_Arena>
- [`RCIFile.cpp`](https://github.com/afritz1/OpenTESArena/blob/db340fcd27dd3725d924606015a5923f7391a94b/OpenTESArena/src/Assets/RCIFile.cpp)
- [`RCIFile.h`](https://github.com/afritz1/OpenTESArena/blob/db340fcd27dd3725d924606015a5923f7391a94b/OpenTESArena/src/Assets/RCIFile.h)
- [`CifRciFile.cs`](https://github.com/Interkarma/daggerfall-unity/blob/509126a07fef1810df23238afc29442627b01064/Assets/Scripts/API/CifRciFile.cs)
