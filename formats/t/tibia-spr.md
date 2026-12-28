---
id: tibia-spr
name: "Tibia sprite file"
also_known_as: ["Tibia.spr"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["spr"]
mime_types: []
platforms: ["Windows"]
developers: ["CipSoft"]
first_released: ""
date_basis: "no source"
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

# Tibia sprite file

All pictures of the online role-playing game Tibia in one file, `Tibia.spr`. Every picture is 32 × 32 pixels in full colour. Larger things in the game are put together from several of them. Clear pixels are left out.

## How to recognise it

There is no fixed signature: the first 32-bit number changes with every version of the game. The second number is the number of pictures.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| older clients | 16-bit number of pictures | [`spritemanager.cpp`](https://github.com/edubart/otclient/blob/dab86e610991092fe8b2471f7de55a7c986b3cd2/src/client/spritemanager.cpp) |
| from client version 9.60 | 32-bit number of pictures | [`game.cpp`](https://github.com/edubart/otclient/blob/dab86e610991092fe8b2471f7de55a7c986b3cd2/src/client/game.cpp) |
| changed clients | red, green, blue and opacity for each pixel | [`spritemanager.cpp`](https://github.com/edubart/otclient/blob/dab86e610991092fe8b2471f7de55a7c986b3cd2/src/client/spritemanager.cpp) |

## What opens it

| Program | What it does |
|---|---|
| OTClient | an open game client (C++); reads the file, and can write it |
| Sprites extractor | saves the pictures as image files ([TibiaJS/sprites-extractor](https://github.com/TibiaJS/sprites-extractor)) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OTClient, `spritemanager.cpp`](https://github.com/edubart/otclient/blob/dab86e610991092fe8b2471f7de55a7c986b3cd2/src/client/spritemanager.cpp): the reader and writer
- [OTClient, `game.cpp`](https://github.com/edubart/otclient/blob/dab86e610991092fe8b2471f7de55a7c986b3cd2/src/client/game.cpp): which client version has which form
- [OpenTibiaBR's OTClient, `spritemanager.cpp`](https://github.com/opentibiabr/otclient/blob/bce8cd213cf2e309137f3be5d4431a562626971c/src/client/spritemanager.cpp): a later version of the same program

## Samples

None recorded yet.

## Original software

- [Tibia 3.0](https://archive.org/details/tibia30), test version, 28 October 1997, Windows
- [Tibia 3.1](https://archive.org/details/tibia31), Windows
- [Tibia 4.0](https://archive.org/details/tibia40), 19 May 1998, Windows
- [Tibia 4.11 for Linux](https://archive.org/details/tibia411-linux), 1998
- [Tibia 6.5 for Linux](https://archive.org/details/tibia65-linux), 2001
- [Tibia 7.0](https://archive.org/details/tibia-7.00), 28 August 2002, Windows
- [Tibia 7.13](https://archive.org/details/tibia-7.13), 2003, Windows

These are installers. Which of them is the first with `Tibia.spr` was not checked.

## Related formats

None known.

## Technical specification

Numbers are little-endian.

| Size | Meaning |
|---:|---|
| 4 | signature, different for each game version |
| 2 or 4 | number of pictures (4 from version 9.60) |
| 4 each | place of each picture from the start of the file; 0 = empty |

The first picture has number 1. Number 0 means "no picture".

**Picture.**

| Offset | Size | Meaning |
|---:|---:|---|
| 0 | 3 | a colour that stood for "clear"; OTClient passes over it |
| 3 | 2 | length of the packed data |
| 5 | … | packed data |

The data is a list of pairs: a 16-bit number of clear pixels, then a 16-bit number of coloured pixels, then red, green and blue for each of those. Pixels go row by row from the top left, and runs go on over the end of a row. Nothing is added to the numbers. What is left after the last pair is clear.

In files made for changed clients each coloured pixel has a fourth byte, its opacity. The file doesn't say so; the client has to know.

## Open questions and notes

- The file `Tibia.dat` beside it says which pictures make up a thing.
- The version of the game that first used this layout wasn't found. The game itself is from 1997 according to Wikipedia.
- The repository of OpenTibiaBR's otclient has a file with instructions for AI helpers (`AGENTS.md`). None of its 300 latest commits is marked as written by one.

## Sources

- Date: no source
- [Wikipedia, "Tibia (video game)"](https://en.wikipedia.org/wiki/Tibia_%28video_game%29): maker of the game
- [OTClient, `spritemanager.cpp`](https://github.com/edubart/otclient/blob/dab86e610991092fe8b2471f7de55a7c986b3cd2/src/client/spritemanager.cpp)
- [OTClient, `game.cpp`](https://github.com/edubart/otclient/blob/dab86e610991092fe8b2471f7de55a7c986b3cd2/src/client/game.cpp)
- [OpenTibiaBR's OTClient, `spritemanager.cpp`](https://github.com/opentibiabr/otclient/blob/bce8cd213cf2e309137f3be5d4431a562626971c/src/client/spritemanager.cpp)
