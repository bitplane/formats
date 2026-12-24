---
id: step-on-it-sssf
name: "Step On It! sssf pictures"
also_known_as: ["sssf"]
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

# Step On It! sssf pictures

Sets of pictures in the Macintosh game Step On It!. A picture is a list of number pairs: so many clear pixels, then so many pixels to copy.

## How to recognise it

A resource of the type `sssf`. It starts with the 32-bit number of pictures. The offsets of the pictures start at 12. There is no signature.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| resource_dasm | tools for Macintosh resources (C++); `render_sprite` with `--sssf` saves the pictures. It needs a colour table from the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [resource_dasm, `StepOnIt-sssf.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/StepOnIt-sssf.cc): the decoder

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Ambrosia sprites (btSP, HrSp, Sprt, SprD)](../a/ambrosia-btsp-hrsp-sprd.md): sprites with commands for clear and copied pixels

## Technical specification

Numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of pictures |
| 4 | 8 | unknown |
| 12 | 4 each | offset of each picture |

**Picture**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 4 | unknown |
| 8 | 4 | offset of the pixels, from the start of the picture |
| 12 | | pairs of bytes |

The first byte of a pair is a number of clear pixels, the second a number of pixels to copy from the pixel data. The pixels run row by row from the top left, across the ends of rows. A pixel is one byte, a number in a colour table that is stored elsewhere. Colour 0 is clear too.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [resource_dasm, `README.md`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/README.md): resource type
- [resource_dasm, `StepOnIt-sssf.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/StepOnIt-sssf.cc)
