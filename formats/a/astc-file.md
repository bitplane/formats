---
id: astc-file
name: "ASTC file"
also_known_as: ["ASTC"]
kinds: ["texture"]
extensions: ["astc"]
mime_types: []
platforms: []
developers: ["Arm"]
first_released: "2012"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["unsupported"]
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# ASTC file

A simple file for one picture packed with ASTC, a way of packing textures that graphics chips can read directly. Arm's encoder writes it.

## How to recognise it

The first four bytes are `13 AB A1 5C`.

## Versions and variants

One version is known. ASTC itself was presented in 2012 and became an extension of OpenGL on 6 August 2012.

## What opens it

| Program | What it does |
|---|---|
| astc-encoder | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Arm: The .astc file format](https://github.com/ARM-software/astc-encoder/blob/main/Docs/FileFormat.md)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [KTX](../k/ktx.md): a container that can also hold ASTC data

## Technical specification

From Arm's description. The header has 16 bytes.

| Offset | Size | Content |
|---|---|---|
| 0 | 4 | `13 AB A1 5C` |
| 4 | 3 | width, height and depth of a block in pixels |
| 7 | 9 | width, height and depth of the picture, 3 bytes each, little-endian |

The blocks follow, 16 bytes each whatever their size in pixels. For flat pictures both depths are 1.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Adaptive_scalable_texture_compression>
- <https://github.com/ARM-software/astc-encoder>
- [Arm: The .astc file format](https://github.com/ARM-software/astc-encoder/blob/main/Docs/FileFormat.md)
