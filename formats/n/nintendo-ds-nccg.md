---
id: nintendo-ds-nccg
name: "NITRO-CHARACTER files (NCG, NCL, NSC, NCE)"
also_known_as: ["NCCG", "NCCL", "NCSC", "NCOB"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["ncg", "ncl", "nsc", "nce"]
mime_types: []
platforms: ["Nintendo DS", "Windows"]
developers: ["Nintendo"]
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
needs: ["date", "samples", "documentation", "software that opens it"]
---

# NITRO-CHARACTER files (NCG, NCL, NSC, NCE)

Work files of the graphics editor NITRO-CHARACTER, with which studios drew tiles, colours, screens and sprites for the Nintendo DS. A converter then turned them into the files of the finished game, `NCGR`, `NCLR`, `NSCR` and `NCER`.

## How to recognise it

The first four letters are readable, while in the files of a finished game they stand backwards:

| Extension | Mark | Contents |
|---|---|---|
| `.ncg` | `NCCG` | tiles |
| `.ncl` | `NCCL` | colours |
| `.nsc` | `NCSC` | tile map |
| `.nce` | `NCOB` | sprites made of parts |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NitroPaint](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/format/nns.c) (Windows, C) | opens tiles, colours, maps and sprites. It writes tiles, colours and maps |
| [Tinke](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/Images/Images/NCCG.cs) (Windows, C#) | shows the same four. The program is no longer maintained |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None beyond the two programs.

## Samples

None recorded yet.

## Original software

- NITRO-CHARACTER, part of Nintendo's development system for the console

## Related formats

- [Nintendo DS NCGR / NCLR / NSCR](../n/nintendo-ds-ncgr-nclr-nscr.md): the files made from these
- [Nintendo DS cells and cell animations (NCER, NANR)](../n/nintendo-ds-ncer-nanr.md): sprites of the finished game

## Technical specification

Numbers have the low byte first. Every file has the common head of the Nitro files: mark (4 bytes), byte order (2), version (2), length of the file (4), length of the head (2) and number of blocks (2). Blocks follow, each with a mark (4 bytes), its length with these 8 bytes (4) and data. The offsets below count from the start of the data of a block. Numbers have 4 bytes if nothing else is said.

**Tiles, `NCCG`**

- `CHAR`: width and height in tiles, then the kind (0 for 4 bits, 1 for 8 bits, 2 for 8 bits with more than one palette). The tiles start at offset 12.
- `ATTR`: width and height, then 1 byte for each tile with the number of its palette.
- `LINK`: name of the matching colour file.
- `CMNT`: a comment.

**Colours, `NCCL`**

- `PALT`: number of colours in one palette, number of palettes, colours with 2 bytes each.
- `CMNT`: a comment.

**Tile map, `NCSC`**

- `SCRN`: width and height in tiles, a number that is not 0 for a map that can be turned and scaled, the colour kind, then the entries from offset 16. They run straight from left to right over the whole width.
- `CLRC`: number of the empty tile (2 bytes).
- `GRID`: whether a grid is shown (4 bytes), its width and height (2 bytes each).
- `LINK` and `CMNT` as above. `ESCR` and `CLRF` occur too.

**Sprites, `NCOB`**

- `CELL`: number of sprites, then for each sprite the number of its parts and 20 bytes for each part: x and y (2 bytes each, with sign), then one byte each for turning on, number of the turning, mirrored left to right, mirrored top to bottom, double size, mode, mosaic, colour kind, shape, size, priority and palette, and at the end the tile number.
- `CNUM`: in the same order a tile number of 4 bytes for each part. NitroPaint uses it in place of the one in `CELL`.
- `CHAR`: the tiles, if they are in the same file.
- Further marks: `GRP `, `ANIM`, `ACTL`, `MODE`, `LABL`, `CCMT`, `ECMT`, `FCMT`, `CLBL`, `EXTR`. Neither program reads them.

## Open questions and notes

- Still to find: documentation of NITRO-CHARACTER
- Still to find: contents of the blocks that no reader uses

## Sources

- Date: no source
- [NitroPaint: `NitroCharacter.c`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroCharacter.c)
- [NitroPaint: `NitroPalette.c`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroPalette.c)
- [NitroPaint: `NitroScreen.c`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroScreen.c)
- [NitroPaint: `NitroCell.c`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroCell.c)
- [Tinke: `NCCL.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/Images/Images/NCCL.cs)
- [Tinke: `NCSC.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/Images/Images/NCSC.cs)
- [Tinke: `NCOB.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/Images/Images/NCOB.cs)
