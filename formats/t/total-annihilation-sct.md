---
id: total-annihilation-sct
name: "Total Annihilation SCT map section"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["sct"]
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

# Total Annihilation SCT map section

A piece of ground for the map editor of the strategy game Total Annihilation, such as a stretch of coast. Maps are put together from such pieces. It holds the pixels, the heights and a small picture for the editor's list.

## How to recognise it

The first four bytes are the version, 02 00 00 00 or 03 00 00 00. There is no other signature.

## Versions and variants

| Version | Difference |
|---:|---|
| 2 | 8 bytes for each cell |
| 3 | 4 bytes for each cell |

## What opens it

| Program | What it does |
|---|---|
| Mappy | map editor (C#); reads sections, with the library TAUtil |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TAUtil, `SctHeader.cs`](https://github.com/MHeasell/TAUtil/blob/9c437a27aeb76afc1642d1f8028c4ec728063d2d/TAUtil/Sct/SctHeader.cs) and [`SctReader.cs`](https://github.com/MHeasell/TAUtil/blob/9c437a27aeb76afc1642d1f8028c4ec728063d2d/TAUtil/Sct/SctReader.cs): header and data
- [TAUtil, `TileAttr.cs`](https://github.com/MHeasell/TAUtil/blob/9c437a27aeb76afc1642d1f8028c4ec728063d2d/TAUtil/Tnt/TileAttr.cs): the cells of both versions
- [kbot, "SCT — Map Sections"](https://github.com/coreprime/kbot/blob/0ab97bfd2633983ba276a3e67ceb76eac95731ff/docs/formats/sct.md): the same layout, from a tool whose commits are mostly marked as written with an AI helper

## Samples

None recorded yet.

## Original software

- [Total Annihilation, demo](https://archive.org/details/TotalAnnihilation_201405), 1997, Windows (21,540,864 bytes)
- [Total Annihilation 1.0](https://archive.org/details/total-annihilation-us-1997-win-1.0), Cavedog Entertainment, 1997, Windows, version for the USA, 2 CDs

## Related formats

- [Total Annihilation TNT map](../t/total-annihilation-tnt.md): the finished map

## Technical specification

Numbers are 32-bit and little-endian, unless something else is said. Places are counted from the start of the file. A tile is 32 × 32 pixels, a cell 16 × 16.

| Offset | Meaning |
|---:|---|
| 0 | version, 2 or 3 |
| 4 | place of the small picture |
| 8 | number of tiles |
| 12 | place of the tile pixels |
| 16 | width in tiles |
| 20 | height in tiles |
| 24 | place of the tile map |

- **Tile map:** width × height tile numbers of 16 bits, row by row from the top.
- **Cells:** right after the tile map, twice as many in each direction. The first byte is the height of the ground. The other 3 bytes, or 7 in version 2, aren't used by the reader.
- **Tile pixels:** 1,024 bytes for each tile, a colour number per pixel, row by row. The palette is in another file of the game.
- **Small picture:** 128 × 128 bytes, a colour number per pixel, without a header.

## Open questions and notes

- The width and height count tiles here, but cells in a finished map.

## Sources

- [Wikipedia, "Total Annihilation"](https://en.wikipedia.org/wiki/Total_Annihilation): maker and date
- [Mappy](https://github.com/MHeasell/Mappy)
- [TAUtil, `SctHeader.cs`](https://github.com/MHeasell/TAUtil/blob/9c437a27aeb76afc1642d1f8028c4ec728063d2d/TAUtil/Sct/SctHeader.cs)
- [`SctReader.cs`](https://github.com/MHeasell/TAUtil/blob/9c437a27aeb76afc1642d1f8028c4ec728063d2d/TAUtil/Sct/SctReader.cs)
- [TAUtil, `TileAttr.cs`](https://github.com/MHeasell/TAUtil/blob/9c437a27aeb76afc1642d1f8028c4ec728063d2d/TAUtil/Tnt/TileAttr.cs)
- [kbot, "SCT — Map Sections"](https://github.com/coreprime/kbot/blob/0ab97bfd2633983ba276a3e67ceb76eac95731ff/docs/formats/sct.md)
