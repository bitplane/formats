---
id: westwood-icn
name: "Westwood ICN icon set"
also_known_as: ["Dune II tiles"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["icn"]
mime_types: []
platforms: ["DOS"]
developers: ["Westwood Studios"]
first_released: "<=1992"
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

# Westwood ICN icon set

The ground and the buildings of the strategy game Dune II, cut into squares of 16 × 16 pixels. Each square has 16 colours, taken from a table of small palettes. A second file, `ICON.MAP`, says which squares make up a building or a kind of ground.

## How to recognise it

The file starts with `FORM`, and has `ICON` at offset 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| OpenDUNE | the rebuilt game (C) |
| Dune Legacy | a new engine for the game (C++) |
| retroGDX | library for old games (Java) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenDUNE, `sprites.c`](https://github.com/OpenDUNE/OpenDUNE/blob/5b3905d59e80c85ef0e0e6d8123b9934b0da29ac/src/sprites.c) and [`file.c`](https://github.com/OpenDUNE/OpenDUNE/blob/5b3905d59e80c85ef0e0e6d8123b9934b0da29ac/src/file.c): `Tiles_LoadICNFile`, and the search for blocks
- [OpenDUNE, `gfx.c`](https://github.com/OpenDUNE/OpenDUNE/blob/5b3905d59e80c85ef0e0e6d8123b9934b0da29ac/src/gfx.c): `GFX_DrawTile`, the pixels and their colours
- [Dune Legacy, `Icnfile.cpp`](https://github.com/henricj/dunelegacy/blob/4bb06ab68b57bf973dd024044d521203cd50929e/src/FileClasses/Icnfile.cpp): a second reader, also for `ICON.MAP`
- [retroGDX, `Icn.java`](https://github.com/IceReaper/retroGDX/blob/fa55ac9e025cf702e85645c80ad8f37b9e0e042f/core/src/retrogdx/games/dune2/readers/Icn.java): a third reader
- [Red Alert's own source code, `ICONSET.CPP`](https://github.com/electronicarts/CnC_Red_Alert/blob/0dc09bb1d6188d1ec79ab4765b22a48b75ffee32/WIN32LIB/TILE/ICONSET.CPP): Westwood's reader for such files, begun in 1991

## Samples

None recorded yet.

## Original software

- [Dune II: The Building of a Dynasty, demo](https://archive.org/details/DuneIiTheBuildingOfADynastyDemo), Westwood Studios, DOS
- [Dune II: The Building of a Dynasty](https://archive.org/details/dune-ii-1.07), 1992, DOS, version 1.07

## Related formats

- [Command & Conquer tileset](../c/command-and-conquer-tileset.md): Westwood's later icon sets, without blocks
- [Westwood CPS](../w/westwood-cps.md): pictures with the same packing
- [Westwood font](../w/westwood-font.md): the letters of the same games

## Technical specification

The file is an IFF file: `FORM`, a 32-bit length, `ICON`, then blocks with a name of four letters and a length. Lengths are big-endian. A block with an odd length is followed by one more byte.

| Block | Content |
|---|---|
| `SINF` | 4 bytes: width, height, shift, bits per pixel |
| `SSET` | the pixels of all squares |
| `RPAL` | palettes of 16 bytes, each byte a colour number of the game's palette |
| `RTBL` | one byte for each square: the number of its palette |

**Size.** The width and height in `SINF` count units of 8 pixels. In Dune II both are 2, for squares of 16 × 16 pixels, with 4 bits per pixel. The readers explain the third byte in two ways: retroGDX shifts the two sizes by it, while Westwood's source calls it the graphics mode, doesn't use it and always multiplies by 8.

**Pixels.** `SSET` starts with a header of 8 bytes in little-endian order: packing (1 byte), an unused byte, the unpacked length (32 bits), and the length of extra data to pass over (16 bits, 0). Packing 0 is none; 4 is LCW, described under [CPS](../w/westwood-cps.md). Then the squares follow each other, 128 bytes each, row by row from the top. The upper half of a byte is the left pixel.

**Colours.** A pixel is a place in the square's palette. If the first colour of that palette is 0, pixels with colour 0 are see-through. Colours 0x90 to 0x9F are those of the player's side; the game adds 16 times the number of the side.

**`ICON.MAP`** is a list of 16-bit little-endian numbers. The first ones say where each group begins, counted in numbers from the start of the file; the very first is also the count of groups. A group is a list of square numbers.

## Open questions and notes

- Westwood's reader also knows the blocks `TRNS` (which squares have clear pixels) and `MAP ` (which picture is used for each square). The readers of Dune II don't look for them.
- With its "enhanced" setting OpenDUNE recolours only 0x90 to 0x96.
- Dune Legacy's repository has a file with instructions for AI helpers (`copilot-instructions.md`). None of its 300 latest commits is marked as written by one.

## Sources

- [Wikipedia, "Dune II"](https://en.wikipedia.org/wiki/Dune_II): maker and date
- [OpenDUNE, `sprites.c`](https://github.com/OpenDUNE/OpenDUNE/blob/5b3905d59e80c85ef0e0e6d8123b9934b0da29ac/src/sprites.c)
- [`file.c`](https://github.com/OpenDUNE/OpenDUNE/blob/5b3905d59e80c85ef0e0e6d8123b9934b0da29ac/src/file.c)
- [OpenDUNE, `gfx.c`](https://github.com/OpenDUNE/OpenDUNE/blob/5b3905d59e80c85ef0e0e6d8123b9934b0da29ac/src/gfx.c)
- [Dune Legacy, `Icnfile.cpp`](https://github.com/henricj/dunelegacy/blob/4bb06ab68b57bf973dd024044d521203cd50929e/src/FileClasses/Icnfile.cpp)
- [retroGDX, `Icn.java`](https://github.com/IceReaper/retroGDX/blob/fa55ac9e025cf702e85645c80ad8f37b9e0e042f/core/src/retrogdx/games/dune2/readers/Icn.java)
- [Red Alert's own source code, `ICONSET.CPP`](https://github.com/electronicarts/CnC_Red_Alert/blob/0dc09bb1d6188d1ec79ab4765b22a48b75ffee32/WIN32LIB/TILE/ICONSET.CPP)
