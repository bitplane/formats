---
id: dark-ages-tile-bank
name: "Dark Ages ground tiles"
also_known_as: ["tilea.bmp", "tileas.bmp"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["bmp"]
mime_types: []
platforms: ["Windows"]
developers: ["Nexon"]
first_released: "<=1999"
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

# Dark Ages ground tiles

The ground tiles of the online game Dark Ages. The files are called `tilea.bmp` and `tileas.bmp` but are not BMP files. The second one holds the snowy versions.

## How to recognise it

The files are inside the game's `.dat` archives under these two names. There is no header, and the length is a multiple of 1,512.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [dalib](https://github.com/eriscorp/dalib) | library that reads and writes the files; some commits (7 of 187) are marked as written with Claude |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [darkages-741-re, `map-tile-banks.md`](https://github.com/ewrogers/darkages-741-re/blob/ebb35fe397e0f0153c836690fa4e3a3a85107c5f/docs/file-formats/map-tile-banks.md): layout and use; the repository has files for AI helpers (`CLAUDE.md`, `AGENTS.md`)
- [dalib, `Tileset.cs`](https://github.com/eriscorp/dalib/blob/e4dee8b67d7b4e54c3bea83b8a582d2b828cdaf9/DALib/Drawing/Tileset.cs): a reader

## Samples

None recorded yet.

## Original software

- [Client 7.41](https://www.darkages.com/download/client.html) at the site of the game (Windows)
- [Clients 7.39, 7.40 and 7.41](https://archive.org/details/DarkAgesKruSetups)

None of them was opened for this page.

## Related formats

- [Dark Ages HPF image](../d/dark-ages-hpf.md): the walls that stand on the ground
- [BMP](../b/bmp.md): the format the name suggests

## Technical specification

Each tile has 1,512 bytes: 27 rows of 56 pixels, one byte per pixel, top row first. The tiles follow each other without any header.

Only a diamond in the middle is used. The rows are 4, 8, 12 … 52, 56, 52 … 8, 4 pixels wide. In row *r*, counted from 0, the diamond starts at pixel 2 × |13 − *r*|. That makes 784 pixels; the rest is padding.

The palettes are files of 768 bytes. The table `mptpal.tbl` chooses one by the number of the tile.

## Open questions and notes

- If the snowy version of a tile is missing, the game shows the normal one.

## Sources

- Date: <https://en.wikipedia.org/wiki/Dark_Ages_(1999_video_game)>
- [darkages-741-re, `map-tile-banks.md`](https://github.com/ewrogers/darkages-741-re/blob/ebb35fe397e0f0153c836690fa4e3a3a85107c5f/docs/file-formats/map-tile-banks.md)
- [dalib, `Tileset.cs`](https://github.com/eriscorp/dalib/blob/e4dee8b67d7b4e54c3bea83b8a582d2b828cdaf9/DALib/Drawing/Tileset.cs)
