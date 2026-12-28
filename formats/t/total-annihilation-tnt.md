---
id: total-annihilation-tnt
name: "Total Annihilation TNT map"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["tnt"]
mime_types: []
platforms: ["Windows"]
developers: ["Cavedog Entertainment"]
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

# Total Annihilation TNT map

The ground of a map in the strategy games Total Annihilation and Total Annihilation: Kingdoms. For the first game the file has the pixels of the ground itself, cut into squares, with the heights and a small overview picture. For the second, the ground comes from JPEG files beside it.

## How to recognise it

The first four bytes are 00 20 00 00 for Total Annihilation or 00 40 00 00 for Kingdoms. 20 10 00 00 is an older kind.

## Versions and variants

| Number at offset 0 | Game | Difference |
|---:|---|---|
| 0x1020 | Total Annihilation, older | 8 bytes per map cell; the place of the overview is at 56 and its flags are at 60 |
| 0x2000 | Total Annihilation | as below |
| 0x4000 | Total Annihilation: Kingdoms | other header; ground from JPEG files |

## What opens it

| Program | What it does |
|---|---|
| Mappy | map editor (C#); reads and writes the first game's maps, with the library TAUtil |
| Robot War Engine | a new engine for the first game (C++) |
| TA3D | another new engine (C++) |
| SwiftTA | tools and engine for macOS and Linux (Swift); shows maps of both games |
| iiCompleteDestruction | library (C#); reads and writes both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TAUtil, `TntHeader.cs`](https://github.com/MHeasell/TAUtil/blob/9c437a27aeb76afc1642d1f8028c4ec728063d2d/TAUtil/Tnt/TntHeader.cs), [`TntReader.cs`](https://github.com/MHeasell/TAUtil/blob/9c437a27aeb76afc1642d1f8028c4ec728063d2d/TAUtil/Tnt/TntReader.cs) and [`TileAttr.cs`](https://github.com/MHeasell/TAUtil/blob/9c437a27aeb76afc1642d1f8028c4ec728063d2d/TAUtil/Tnt/TileAttr.cs): the first game's header and data
- [Robot War Engine, `TntArchive.h`](https://github.com/MHeasell/rwe/blob/b2d8a314b14142d8873400160768777532b1dcab/src/rwe/io/tnt/TntArchive.h) and [`TntArchive.cpp`](https://github.com/MHeasell/rwe/blob/b2d8a314b14142d8873400160768777532b1dcab/src/rwe/io/tnt/TntArchive.cpp): the same, with notes on the units
- [SwiftTA, `ta_TNT.h`](https://github.com/loganjones/SwiftTA/blob/61ff6a33de7610bc10fd6eeb7b4901207e91aa77/SwiftTA-Ctypes/Sources/SwiftTA-Ctypes/ta_TNT.h): both headers with a note on every field; the author worked from `ta-tnt-fmt.txt` by Saruman and Bobban
- [SwiftTA, `MapModel.swift`](https://github.com/loganjones/SwiftTA/blob/61ff6a33de7610bc10fd6eeb7b4901207e91aa77/SwiftTA-Core/Sources/SwiftTA-Core/MapModel.swift): the reader for both
- [iiCompleteDestruction, `TntProcessorV2.cs`](https://github.com/btigi/iiCompleteDestruction/blob/15b4276070ef1ee11cc90b87c4d1b3418c0fff71/src/TntProcessorV2.cs): a second reader for Kingdoms
- [Open Annihilation, "Total Annihilation TNT map format"](https://github.com/open-annihilation/open-annihilation/blob/cde972f066a12aa8fb4c7ecdc7cbcdbfa182fe2d/src/formats/tnt/README.md): the older kind 0x1020
- [Wotsit's list of game formats, 2005](http://web.archive.org/web/2005id_/http://www.wotsit.org/search.asp?page=4&s=game): names the document by Saruman and Bobban; the file itself wasn't kept

## Samples

None recorded yet.

## Original software

- [Total Annihilation, demo](https://archive.org/details/TotalAnnihilation_201405), 1997, Windows (21,540,864 bytes)
- [Total Annihilation 1.0](https://archive.org/details/total-annihilation-us-1997-win-1.0), Cavedog Entertainment, 1997, Windows, version for the USA, 2 CDs

## Related formats

- [Total Annihilation SCT map section](../t/total-annihilation-sct.md): pieces of ground from which maps are put together
- [GAF (Total Annihilation)](../g/gaf-total-annihilation.md): the sprites of the same games
- [Total Annihilation font (FNT)](../t/total-annihilation-font.md): the letters

## Technical specification

Numbers are little-endian. Places are counted from the start of the file. A cell is 16 × 16 pixels, a tile is 32 × 32.

**Total Annihilation**

| Offset | Size | Meaning |
|---:|---:|---|
| 0 | 4 | 0x2000 |
| 4 | 4 | width in cells; halve it for tiles |
| 8 | 4 | height in cells |
| 12 | 4 | place of the tile map |
| 16 | 4 | place of the cells |
| 20 | 4 | place of the tile pixels |
| 24 | 4 | number of tiles |
| 28 | 4 | number of things on the map, such as trees |
| 32 | 4 | place of their names |
| 36 | 4 | sea level |
| 40 | 4 | place of the overview picture |
| 44 | 4 | usually 1; bit 0 says that there is an overview picture |
| 48 | 16 | 0 |

- **Tile map:** (width ÷ 2) × (height ÷ 2) tile numbers of 16 bits, row by row from the top.
- **Tile pixels:** 1,024 bytes for each tile, a colour number per pixel, row by row. The palette is in another file of the game.
- **Cells:** 4 bytes each, width × height of them: height of the ground (1 byte), number of the thing that stands there (2 bytes), 1 unused byte. 0xFFFF is nothing, 0xFFFC a hole in the map; the meaning of 0xFFFE isn't known.
- **Names:** a 32-bit number, then a name of 128 bytes, filled up with zeros.
- **Overview picture:** width and height (32 bits each), then one byte per pixel. If the map isn't square, the rest at the right or bottom is filled with colour 0x64; the readers cut it off.

**Total Annihilation: Kingdoms**

| Offset | Size | Meaning |
|---:|---:|---|
| 0 | 4 | 0x4000 |
| 4 | 4 | width in cells |
| 8 | 4 | height in cells |
| 12 | 4 | sea level |
| 16 | 4 | place of the heights, 1 byte per cell |
| 20 | 4 | place of the numbers of things, 2 bytes per cell |
| 24 | 4 | place of their names, as above |
| 28 | 4 | number of names |
| 32 | 4 | place of the JPEG numbers, 4 bytes per tile |
| 36 | 4 | place of the column numbers, 1 byte per tile |
| 40 | 4 | place of the row numbers, 1 byte per tile |
| 44 | 4 | place of the small overview picture |
| 48 | 4 | place of the large overview picture |

To draw a tile, take the JPEG file with that number and cut 32 × 32 pixels from it, at 32 × column and 32 × row.

## Open questions and notes

- The notes in SwiftTA's `ta_TNT.h` say that the column and row numbers have 32 bits. Its own reader and iiCompleteDestruction read one byte.
- iiCompleteDestruction ends the Kingdoms header at offset 48 and knows one overview picture. [kbot's page on these maps](https://github.com/coreprime/kbot/blob/0ab97bfd2633983ba276a3e67ceb76eac95731ff/docs/formats/takmap.md) says the same, but the bytes of a real file that it prints have the heights at 0x34 = 52, so there is room for the second one. Of kbot's 300 latest commits 218 are marked as written with an AI helper.
- Open Annihilation's repository has instructions for AI helpers (`AGENTS.md`), and 3 of its 300 latest commits are marked. Robot War Engine has a file for Claude (`CLAUDE.md`), and one marked commit.

## Sources

- [Wikipedia, "Total Annihilation"](https://en.wikipedia.org/wiki/Total_Annihilation): maker and date
- [Wikipedia, "Total Annihilation: Kingdoms"](https://en.wikipedia.org/wiki/Total_Annihilation:_Kingdoms)
- [Mappy](https://github.com/MHeasell/Mappy) and [TA3D](https://github.com/zuzuf/TA3D)
- [TAUtil, `TntHeader.cs`](https://github.com/MHeasell/TAUtil/blob/9c437a27aeb76afc1642d1f8028c4ec728063d2d/TAUtil/Tnt/TntHeader.cs)
- [`TntReader.cs`](https://github.com/MHeasell/TAUtil/blob/9c437a27aeb76afc1642d1f8028c4ec728063d2d/TAUtil/Tnt/TntReader.cs)
- [`TileAttr.cs`](https://github.com/MHeasell/TAUtil/blob/9c437a27aeb76afc1642d1f8028c4ec728063d2d/TAUtil/Tnt/TileAttr.cs)
- [Robot War Engine, `TntArchive.h`](https://github.com/MHeasell/rwe/blob/b2d8a314b14142d8873400160768777532b1dcab/src/rwe/io/tnt/TntArchive.h)
- [`TntArchive.cpp`](https://github.com/MHeasell/rwe/blob/b2d8a314b14142d8873400160768777532b1dcab/src/rwe/io/tnt/TntArchive.cpp)
- [SwiftTA, `ta_TNT.h`](https://github.com/loganjones/SwiftTA/blob/61ff6a33de7610bc10fd6eeb7b4901207e91aa77/SwiftTA-Ctypes/Sources/SwiftTA-Ctypes/ta_TNT.h)
- [SwiftTA, `MapModel.swift`](https://github.com/loganjones/SwiftTA/blob/61ff6a33de7610bc10fd6eeb7b4901207e91aa77/SwiftTA-Core/Sources/SwiftTA-Core/MapModel.swift)
- [iiCompleteDestruction, `TntProcessorV2.cs`](https://github.com/btigi/iiCompleteDestruction/blob/15b4276070ef1ee11cc90b87c4d1b3418c0fff71/src/TntProcessorV2.cs)
- [Open Annihilation, "Total Annihilation TNT map format"](https://github.com/open-annihilation/open-annihilation/blob/cde972f066a12aa8fb4c7ecdc7cbcdbfa182fe2d/src/formats/tnt/README.md)
- [Wotsit's list of game formats, 2005](http://web.archive.org/web/2005id_/http://www.wotsit.org/search.asp?page=4&s=game)
