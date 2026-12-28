---
id: x-com-pck
name: "PCK sprites (UFO: Enemy Unknown)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["pck", "tab"]
mime_types: []
platforms: ["DOS"]
developers: ["Mythos Games", "MicroProse"]
first_released: "<=1994"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# PCK sprites (UFO: Enemy Unknown)

The sprites of UFO: Enemy Unknown (X-COM: UFO Defense) and its follower Terror from the Deep. The pixels of all sprites are in the `.pck` file, and a `.tab` file says where each begins. Neither gives the size, so the program has to know it: 32 by 40 for the map, the units and the mouse pointer, and 32 by 48 for the things in `BIGOBS.PCK`.

## How to recognise it

There is no signature. The first number in the `.tab` file is 0. Each sprite ends with 0xFF.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [OpenXcom](https://github.com/OpenXcom/OpenXcom) | a new engine for the games, loads the sprites |
| [PckView, part of OpenXCOM.Tools](https://github.com/kevL/OpenXCOM.Tools) (Windows) | shows, changes and saves the sprites |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- OpenXcom, [`SurfaceSet.cpp`](https://github.com/OpenXcom/OpenXcom/blob/4a4bae5fa2e5a09282928e84943fc84b093e34ff/src/Engine/SurfaceSet.cpp): the reader, and [`Mod.cpp`](https://github.com/OpenXcom/OpenXcom/blob/4a4bae5fa2e5a09282928e84943fc84b093e34ff/src/Mod/Mod.cpp) for the sizes
- OpenXCOM.Tools, [`PckSprite.cs`](https://github.com/kevL/OpenXCOM.Tools/blob/7858bcb452dfe1632d00437eaba353d48f1868a2/XCom/Sprites/Types/PckSprite.cs) and [`Spriteset.cs`](https://github.com/kevL/OpenXCOM.Tools/blob/7858bcb452dfe1632d00437eaba353d48f1868a2/XCom/Sprites/Spriteset.cs): a second reader, which also writes the files
- [UFOpaedia: Image Formats](https://www.ufopaedia.org/index.php/Image_Formats) (not checked: the site refuses automated readers)

## Samples

- UFO: Enemy Unknown, linked below: `GEOGRAPH/BASEBITS.PCK` (26,596 bytes), `GEOGRAPH/INTICON.PCK` (6,043 bytes) and in `TERRAIN` for example `BARN.PCK` (11,281 bytes) and `BRAIN.PCK` (5,294 bytes)
- Demo of Terror from the Deep, linked below: in `TERRAIN` for example `ATLANTIS.PCK` (35,281 bytes), `SAND.PCK` (9,730 bytes) and `TRITON.PCK` (34,188 bytes)

## Original software

- [UFO: Enemy Unknown](https://archive.org/details/ufo-enemy-unknown): 1994, version 1
- [X-COM: UFO Defense](https://archive.org/details/XCOMUFOD): the American edition of the same game
- [X-COM: Terror from the Deep, demo](https://archive.org/details/XCOMTerrorfromtheDeep_1020): 1995

None of them was opened for this page.

## Related formats

- [PCK sprites (X-COM: Apocalypse)](../x/x-com-apocalypse-pck.md): another format with the same endings
- [SPK pictures](../x/x-com-spk.md): full pictures of the same games; some of them have the ending `.pck` too
- [SCR and DAT](../x/x-com-scr.md) and [BDY](../x/x-com-bdy.md): the other pictures of the same games

## Technical specification

**`.tab`**: the place of each sprite in the `.pck` file, with 2 bytes in the first game and 4 in the second. OpenXcom tells them apart by the first 4 bytes: if they are all 0, it is the second kind. It counts the entries and doesn't use the places, since the sprites stand one after the other.

**`.pck`**, for each sprite:

1. a byte with the number of empty rows at the top
2. then bytes in a row: 0xFE means that the next byte is a number of clear pixels, 0xFF ends the sprite, and all others are a pixel

The runs of clear pixels go on over the end of a row. What comes after 0xFF is clear. Colour 0 is clear. The palette is in another file.

## Open questions and notes

- The two readers agree on the packing. PckView does use the places in the `.tab` file, and expects 0xFF as the last byte before the next place.
- The wiki that also describes the format refuses automated readers and was not opened.

## Sources

- Date: <https://en.wikipedia.org/wiki/UFO:_Enemy_Unknown>
- [`SurfaceSet.cpp`](https://github.com/OpenXcom/OpenXcom/blob/4a4bae5fa2e5a09282928e84943fc84b093e34ff/src/Engine/SurfaceSet.cpp)
- [`Mod.cpp`](https://github.com/OpenXcom/OpenXcom/blob/4a4bae5fa2e5a09282928e84943fc84b093e34ff/src/Mod/Mod.cpp)
- [`PckSprite.cs`](https://github.com/kevL/OpenXCOM.Tools/blob/7858bcb452dfe1632d00437eaba353d48f1868a2/XCom/Sprites/Types/PckSprite.cs)
- [`Spriteset.cs`](https://github.com/kevL/OpenXCOM.Tools/blob/7858bcb452dfe1632d00437eaba353d48f1868a2/XCom/Sprites/Spriteset.cs)
- [UFOpaedia: Image Formats](https://www.ufopaedia.org/index.php/Image_Formats)
- Date and maker: <https://en.wikipedia.org/wiki/UFO:_Enemy_Unknown>
