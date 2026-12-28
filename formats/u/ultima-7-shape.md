---
id: ultima-7-shape
name: "Ultima VII shape"
also_known_as: ["SHP", "SHAPES.VGA"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["shp", "vga", "flx"]
mime_types: []
platforms: ["DOS"]
developers: ["Origin Systems"]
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

# Ultima VII shape

The pictures of the role-playing game Ultima VII and its second part: things, people, faces, letters and ground pieces. A shape is a set of frames, each with a hot spot and made of short pieces of rows, so clear pixels take no space. The `.vga` files hold hundreds of shapes in one archive.

## How to recognise it

A shape on its own starts with its length as a 32-bit number, followed by the place of the first frame. That place is 4 + 4 × the number of frames. A ground piece has no header: its length is a multiple of 64 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Exult | the rebuilt game engine and its tools (C++); reads and writes shapes. The repository has a file with instructions for AI helpers (`AGENTS.md`), and a few recent commits are marked as written with one |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Exult, `u7tech.txt`](https://github.com/exult/exult/blob/2655b1983113d1b8b3a6be8e5deea8bdcc1bca8e/docs/u7tech.txt): notes on the game's files
- [Exult, `vgafile.cc`](https://github.com/exult/exult/blob/2655b1983113d1b8b3a6be8e5deea8bdcc1bca8e/shapes/vgafile.cc): reads, draws and writes shapes

## Samples

None recorded yet.

## Original software

- [The Complete Ultima VII](https://archive.org/details/Complete_Ultima_VII_The_1995_Electronic_Arts), Origin Systems, 1995, DOS, disc image: both parts of the game, packed in `ULTIMA7.ZIP` and `SERPENT.ZIP`

## Related formats

- [Wing Commander shape](../w/wing-commander-shape.md): the same maker's space games pack their frames the same way
- [Ultima VIII shape](../u/ultima-8-shape.md): the next game of the series
- [Worlds of Ultima font](../w/worlds-of-ultima-font.md): letters of the games before

## Technical specification

Numbers are little-endian. Pixels are numbers into a 256-colour palette. The palettes are in another file, `PALETTES.FLX`, as 256 × 3 bytes with values from 0 to 63.

**Shape.** A 32-bit length of the whole shape, then a 32-bit place for each frame, counted from the start of the shape. The number of frames is (first place − 4) / 4. Exult takes data as a shape when the first number is the length of the entry, or one less when that length is even.

**Frame.**

| Offset | Size | Meaning |
|---:|---:|---|
| 0 | 2 | pixels right of the hot spot |
| 2 | 2 | pixels left of the hot spot |
| 4 | 2 | pixels above the hot spot |
| 6 | 2 | pixels below the hot spot |

The column and row of the hot spot itself aren't counted, so the width is left + right + 1 and the height above + below + 1. All four are signed.

**Pieces.** They follow until a 16-bit 0. Each starts with a 16-bit number, whose lowest bit is the kind and whose other bits are the number of pixels. Then come *x* and *y* of the first pixel, 16 bits each, signed and counted from the hot spot.

- kind 0: the pixels follow, one byte each
- kind 1: blocks follow until the number of pixels is reached. A block starts with a byte: its lowest bit is the kind, the upper 7 bits are a number of pixels. Kind 0 has that many pixels behind it, kind 1 has one pixel that is repeated

Nothing is added to the lengths. A piece stays in one row. Pixels that no piece covers are clear.

**Ground pieces.** The first 150 shapes of `SHAPES.VGA` have no header. They are 8 × 8 pixels of one byte, row by row from the top left, one frame after another.

## Open questions and notes

- The game also uses frame numbers with 32 added. Such a frame is not in the file: it is the frame mirrored along a diagonal while drawing.

## Sources

- [Wikipedia, "Ultima VII: The Black Gate"](https://en.wikipedia.org/wiki/Ultima_VII:_The_Black_Gate): maker and release date
- [Exult, `u7tech.txt`](https://github.com/exult/exult/blob/2655b1983113d1b8b3a6be8e5deea8bdcc1bca8e/docs/u7tech.txt)
- [Exult, `vgafile.cc`](https://github.com/exult/exult/blob/2655b1983113d1b8b3a6be8e5deea8bdcc1bca8e/shapes/vgafile.cc)
