---
id: syndicate-map-tiles
name: "Syndicate map tiles (HBLK01.DAT)"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["dat"]
mime_types: []
platforms: ["DOS"]
developers: ["Bullfrog Productions"]
first_released: "<=1993"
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

# Syndicate map tiles (HBLK01.DAT)

The 256 building blocks of the city maps in Bullfrog's game Syndicate, in 16 colours. Each block is seen at an angle from above and is made of six smaller pieces.

## How to recognise it

There is no signature. The file is `HBLK01.DAT`. It starts with 1,536 offsets of 4 bytes, and the smallest that isn't blank is 6144 or more.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FreeSynd](https://freesynd.sourceforge.io/) (a new engine for the game) | loads and draws the tiles |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FreeSynd: file formats](https://freesynd.sourceforge.io/ff.php), with drawings of the pieces
- [libsyndicate manual](https://icculus.org/projects/libsyndicate/libsyndicate.pdf) (PDF, 2007), sections 3.5 to 3.7: the tiles, the maps and the type of each tile
- FreeSynd's source: [`tilemanager.cpp`](https://github.com/videogamepreservation/freesynd/blob/fa08136b239dbcbb0370a73ef7df4420d3834513/freesynd/branches/rework-actions/src/gfx/tilemanager.cpp)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Bullfrog sprites (.dat and .tab)](../b/bullfrog-tab-sprites.md): the sprites of the same game
- [Syndicate fonts (HFNT01.DAT, HREQ.DAT)](../s/syndicate-fonts.md): its letters

## Technical specification

Numbers have their low byte first.

A tile is 64x48 pixels: two pieces across and three down, each 32x16. Tiles can share pieces.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 6144 | for each of 256 tiles, six offsets of 4 bytes |
| 6144 | 320 each | the pieces; 986 of them by the libsyndicate manual |

An offset counts from the start of the file. If it is below 6144, the piece is blank. The order of the six is: left column, then right column. The sources disagree on the direction: FreeSynd's page on file formats says from bottom to top, but its later source, which plays the game, draws the first piece of a column at the top.

**A piece** has 16 rows of 20 bytes. The first row is the bottom one by FreeSynd's page, and the top one in its source. A row is five groups of 4 bytes. The first group marks the clear pixels with 1; the others hold bits 0, 1, 2 and 3 of the colours. In each group the highest bit of the first byte is the pixel on the left.

The palette is in another file, `HPAL01.DAT` to `HPAL05.DAT`: 16 colours count, with red, green and blue from 0 to 63.

`COL01.DAT` has one byte for each tile with its type, such as a slope, a wall or a road. The `MAPxx.DAT` files say which tile goes where.

## Open questions and notes

None recorded yet.

## Sources

- [Wikipedia: Syndicate](https://en.wikipedia.org/wiki/Syndicate_%281993_video_game%29) (2 July 1993)
- [FreeSynd: file formats](https://freesynd.sourceforge.io/ff.php)
- [libsyndicate manual](https://icculus.org/projects/libsyndicate/libsyndicate.pdf)
- [`tilemanager.cpp`](https://github.com/videogamepreservation/freesynd/blob/fa08136b239dbcbb0370a73ef7df4420d3834513/freesynd/branches/rework-actions/src/gfx/tilemanager.cpp)
