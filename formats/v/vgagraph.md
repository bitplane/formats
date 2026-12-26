---
id: vgagraph
name: "Wolfenstein 3-D graphics file (VGAGRAPH)"
also_known_as: ["VGAGRAPH.WL6", "VGAHEAD", "VGADICT"]
kinds: ["raster", "game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["wl6"]
mime_types: []
platforms: ["DOS"]
developers: ["id Software"]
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

# Wolfenstein 3-D graphics file (VGAGRAPH)

One file with the menu pictures, status bar, title screens, fonts and texts of Wolfenstein 3-D and Spear of Destiny, in 256 colours. The walls and figures of the game are in another file, `VSWAP`. It is the successor of [EGAGRAPH](../e/egagraph.md) and needs two small files beside it: `VGAHEAD`, which says where each piece starts, and `VGADICT`, the tree for unpacking.

## How to recognise it

There is no signature. The three files are called `VGAGRAPH`, `VGAHEAD` and `VGADICT`, with the same ending, `.WL6` in the full version of Wolfenstein 3-D. `VGADICT` has 1,020 used bytes. The size of `VGAHEAD` is a multiple of 3.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ECWolf](https://github.com/ECWolfEngine/ECWolf) (C++, open source) | a new engine for the game; reads the files of several games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The game's own source code: [`ID_CA.C`](https://github.com/id-Software/wolf3d/blob/05167784ef009d0d0daefe8d012b027f39dc8541/WOLFSRC/ID_CA.C) loads and unpacks, [`ID_VH.H`](https://github.com/id-Software/wolf3d/blob/05167784ef009d0d0daefe8d012b027f39dc8541/WOLFSRC/ID_VH.H) has the tables, [`ID_VH.C`](https://github.com/id-Software/wolf3d/blob/05167784ef009d0d0daefe8d012b027f39dc8541/WOLFSRC/ID_VH.C) and [`ID_VL.C`](https://github.com/id-Software/wolf3d/blob/05167784ef009d0d0daefe8d012b027f39dc8541/WOLFSRC/ID_VL.C) draw, and [`GFXV_WL6.H`](https://github.com/id-Software/wolf3d/blob/05167784ef009d0d0daefe8d012b027f39dc8541/WOLFSRC/GFXV_WL6.H) names each piece
- ECWolf, [`file_vgagraph.cpp`](https://github.com/ECWolfEngine/ECWolf/blob/8fbaf4e47c2e0314840bed557287bd505c80d7ce/src/resourcefiles/file_vgagraph.cpp): finds out how many pieces of each kind there are

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [id Software graphics file (EGAGRAPH)](../e/egagraph.md): the same idea for 16 colours

## Technical specification

Numbers have their low byte first.

**`VGAHEAD`** has a 3-byte place for each piece and one more for the end. `FFFFFF` means that the piece doesn't exist. A piece goes up to the next one that exists.

**`VGADICT`** is a Huffman tree of 255 nodes with two 2-byte numbers each, the first for a 0 bit and the second for a 1 bit. A number below 256 is a finished byte. Otherwise it is 256 plus the number of the next node. Each byte starts at node 254. Bits are taken from the low end of each byte.

**Pieces.** Each starts with its unpacked size in 4 bytes, except the small tiles. The packed data follow. The order is:

| Pieces | In the full version | Holds |
|---|---|---|
| 0 | 0 | sizes of the pictures: width and height in pixels, 2 bytes each |
| fonts | 1–2 | see below |
| pictures | 3–134 | one byte per pixel |
| tiles | 135 | 72 tiles of 8 × 8 in one piece, without a size in front |
| other | 136–148 | texts and recorded games |

**Pictures.** The width is a multiple of 4. The picture is stored in four parts, one after another. The first part has the pixels 0, 4, 8 … of each row, the second has 1, 5, 9 …, and so on. Each part goes row by row from the top and is width / 4 bytes wide. This is the order of the memory of a VGA card. Tiles are stored in the same way, 64 bytes each.

**Fonts.** The height (2 bytes), then for 256 letters the place of their pixels, counted from the start of the piece (2 bytes each), then 256 widths (1 byte each). The pixels have one byte each, row by row, without the four parts. 0 is clear; anything else is drawn in the colour the program has chosen.

**Colours.** The palette isn't in these files. It is in the program.

## Open questions and notes

- The number of pieces of each kind is fixed in the program. ECWolf works it out: it unpacks the table of sizes, and tests which pieces after it look like fonts.
- ECWolf also handles add-ons with a wrong size in piece 0, and one with a useless piece before the tiles.

## Sources

- Date: <https://en.wikipedia.org/wiki/Wolfenstein_3D>
- [`ID_CA.C`](https://github.com/id-Software/wolf3d/blob/05167784ef009d0d0daefe8d012b027f39dc8541/WOLFSRC/ID_CA.C)
- [`ID_VH.H`](https://github.com/id-Software/wolf3d/blob/05167784ef009d0d0daefe8d012b027f39dc8541/WOLFSRC/ID_VH.H)
- [`ID_VH.C`](https://github.com/id-Software/wolf3d/blob/05167784ef009d0d0daefe8d012b027f39dc8541/WOLFSRC/ID_VH.C)
- [`ID_VL.C`](https://github.com/id-Software/wolf3d/blob/05167784ef009d0d0daefe8d012b027f39dc8541/WOLFSRC/ID_VL.C)
- [`GFXV_WL6.H`](https://github.com/id-Software/wolf3d/blob/05167784ef009d0d0daefe8d012b027f39dc8541/WOLFSRC/GFXV_WL6.H)
- [`file_vgagraph.cpp`](https://github.com/ECWolfEngine/ECWolf/blob/8fbaf4e47c2e0314840bed557287bd505c80d7ce/src/resourcefiles/file_vgagraph.cpp)
