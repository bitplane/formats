---
id: the-zone-spri
name: "TheZone Spri sprite"
also_known_as: ["Spri"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["rsrc"]
mime_types: []
platforms: ["Classic Mac OS"]
developers: []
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
needs: ["date", "developer", "samples", "documentation"]
---

# TheZone Spri sprite

Square sprites of the Macintosh game TheZone. Behind the pixels there is no mask but a piece of machine code for the 68000 processor, which draws the sprite and leaves out the clear pixels. To know what is clear, a reader has to run that code.

## How to recognise it

A resource of the type `Spri`. There is no signature. The first 16-bit number is the side length, and the second is its square.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| resource_dasm | tools for Macintosh resources (C++); `render_sprite` with `--Spri` saves a sprite. It runs the drawing code in an emulated processor. It needs a colour table from the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [resource_dasm, `TheZone-Spri.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/TheZone-Spri.cc): the decoder

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Ambrosia sprites (btSP, HrSp, Sprt, SprD)](../a/ambrosia-btsp-hrsp-sprd.md): sprites with commands instead of code

## Technical specification

Numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | side length s |
| 2 | 2 | s × s |
| 4 | 1 | 0: drawing code follows the pixels, 1: a mask follows |
| 5 | 1 | unused |
| 6 | s × s | pixels, row by row, one byte each |
| | | drawing code or mask |

A pixel is a number in a colour table that is stored elsewhere.

## Open questions and notes

- The decoder refuses sprites with a mask, so its layout isn't described.

## Sources

- Date: no source
- [resource_dasm, `README.md`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/README.md): resource type
- [resource_dasm, `TheZone-Spri.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/TheZone-Spri.cc)
