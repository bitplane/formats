---
id: master-of-orion-lbx
name: "LBX graphics and fonts (Master of Orion, Master of Magic)"
also_known_as: []
kinds: ["animation", "game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["lbx"]
mime_types: []
platforms: ["DOS"]
developers: ["Simtex"]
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
needs: ["samples"]
---

# LBX graphics and fonts (Master of Orion, Master of Magic)

The package of the first Master of Orion and of Master of Magic. A `.lbx` file holds pictures, sounds, fonts or tables. A picture has one or more frames that are stored column by column.

## How to recognise it

The bytes AD FE 00 00 stand at offset 2.

## Versions and variants

- **Master of Orion** (1993)
- **Master of Magic** (1994): the same frames, but a picture can also be stored without packing. See below

## What opens it

| Program | What it does |
|---|---|
| [1oom](https://github.com/1oom-fork/1oom) | a new engine for the game, with tools that look into `.lbx` files |
| [LbxTools](https://github.com/pgrudzien12/LbxTools) (C#) | turns the pictures into BMP files |
| [MoM-RTGT](https://github.com/jbalcomb/MoM-RTGT/blob/9fd2a2eeda78375cb6d9c6ac7a349b74049a6a17/QMoMCommon/QMoMLbx.cpp) | tools for Master of Magic; read and write the pictures of that game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [1oom: MOO1 .lbx file format](https://github.com/1oom-fork/1oom/blob/2ed6f4a9172ef691dfbebd24eabece98605e1719/doc/format_lbx.txt) and the reader [`lbxgfx.c`](https://github.com/1oom-fork/1oom/blob/2ed6f4a9172ef691dfbebd24eabece98605e1719/src/lbxgfx.c)
- LbxTools, [`RunLengthDecoder.cs`](https://github.com/pgrudzien12/LbxTools/blob/4b9cc58de7697654cf45b53670dc18d1a307c788/gfx/RunLengthDecoder.cs) and [`GfxHeader.cs`](https://github.com/pgrudzien12/LbxTools/blob/4b9cc58de7697654cf45b53670dc18d1a307c788/gfx/Structures/GfxHeader.cs): a second reader of the pictures
- MoM-RTGT, [`QMoMLbx.cpp`](https://github.com/jbalcomb/MoM-RTGT/blob/9fd2a2eeda78375cb6d9c6ac7a349b74049a6a17/QMoMCommon/QMoMLbx.cpp): reader and writer for Master of Magic

## Samples

None recorded yet.

## Original software

The two games, both made by Simtex and sold by MicroProse.

## Related formats

- [LBX of Master of Orion II](../m/master-of-orion-2-lbx.md): the same package with another kind of picture

## Technical specification

Numbers have 2 bytes and the low byte first, if nothing else is said.

**Package**: number of items, AD FE, 0, kind (0 pictures, 1 sound, 2 fonts and palettes, 3 and 5 tables), then the place of each item (4 bytes). An item ends where the next one begins. At 0x200 there is a name of 32 bytes for each item.

**Picture**:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 2 | width |
| 0x02 | 2 | height |
| 0x04 | 2 | 0 |
| 0x06 | 2 | number of frames |
| 0x08 | 2 | the frame to go on with after the last one |
| 0x0A | 4 | 0 |
| 0x0E | 2 | place of the palette, or 0 |
| 0x10 | 1 | 1 if each frame stands alone. If 0, all frames before it must be drawn first |
| 0x11 | 1 | kind of the pixels, 0 or 1 |
| 0x12 | 4 each | places of the frames, and one more for the end of the last frame |

Places count from the start of the picture.

**Frame**: one byte that says whether to draw over the last frame (0) or to clear first (1). Then come the columns from left to right. A column begins with a byte:

- 0xFF: nothing in this column
- 0x00: plain pieces
- 0x80: packed pieces

After 0x00 or 0x80 a byte gives the length of the rest of the column. A piece has the length of its data, the number of pixels to skip downwards, and the data. These two bytes count in the length of the column, but not in that of the piece. In a packed piece a byte above 223 means that the next byte is repeated (value − 223) times. Other bytes are pixels.

In pixels of kind 1 the values from 0xE8 on don't stand for a colour but change what is behind them, by a table. Only one file, `council.lbx`, has them.

**Palette**: place of the colours, first colour, number of colours, 0. A colour has red, green and blue from 0 to 63.

**Fonts** are the first item of `fonts.lbx`. It has up to 8 fonts, with tables for all of them:

| Offset | Meaning |
|---|---|
| 0x16A | heights of the fonts, 2 bytes each |
| 0x17A | gaps between the letters, 2 bytes each |
| 0x18A | gaps between the lines, 2 bytes each |
| 0x19A | widths of the letters, 0x60 bytes for each font |
| 0x49A | places of the letters, 0xC0 bytes for each font (2 bytes for a letter) |
| 0xA9D | the letters |

Items 2 to 12 of `fonts.lbx` hold the palettes, each with 256 colours of the same kind at its start.

The first letter is the space (character 0x20). Letters are stored in columns too. In a byte below 0x80 the upper 4 bits are a number of pixels and the lower 4 bits one of 16 colours. 0x80 means the next column, and a higher one skips (value − 128) pixels.

**Master of Magic.** Its reader follows the same head, frames, columns and palettes. It tells one more case: if the number of frames is 0, there is a single picture that isn't packed. Its pixels start 16 bytes after the start of the picture, width × height bytes, column by column from the left, each from the top down.

## Open questions and notes

- The author of the reader for Master of Magic marks the pictures that aren't packed as a guess. A comment in the source says that the number at 0x04 is then 0xDE0A.
- The same source describes the tables of the fonts in Master of Magic in a comment: 0x120 bytes for the places of each font and the letters from 0xA9A on. This doesn't fit the numbers of 1oom above. Whether the games differ here isn't known.
- The document and the first reader are by the same project, which was made from the game's program. LbxTools agrees on the pictures, except for one thing: with a palette in the picture, it takes high bytes for runs in columns that begin with 0x00 too, from the first number after the palette's colours.
- The fonts rest on 1oom alone.

## Sources

- Year of Master of Magic: <https://en.wikipedia.org/wiki/Master_of_Magic>
- [`QMoMLbx.cpp`](https://github.com/jbalcomb/MoM-RTGT/blob/9fd2a2eeda78375cb6d9c6ac7a349b74049a6a17/QMoMCommon/QMoMLbx.cpp)
- Date: <https://en.wikipedia.org/wiki/Master_of_Orion>
- [1oom: MOO1 .lbx file format](https://github.com/1oom-fork/1oom/blob/2ed6f4a9172ef691dfbebd24eabece98605e1719/doc/format_lbx.txt)
- [`lbxgfx.c`](https://github.com/1oom-fork/1oom/blob/2ed6f4a9172ef691dfbebd24eabece98605e1719/src/lbxgfx.c)
- [`RunLengthDecoder.cs`](https://github.com/pgrudzien12/LbxTools/blob/4b9cc58de7697654cf45b53670dc18d1a307c788/gfx/RunLengthDecoder.cs)
- [`GfxHeader.cs`](https://github.com/pgrudzien12/LbxTools/blob/4b9cc58de7697654cf45b53670dc18d1a307c788/gfx/Structures/GfxHeader.cs)
