---
id: bioware-txb
name: "BioWare TXB textures"
also_known_as: []
kinds: ["raster", "texture"]
extensions: ["txb"]
mime_types: []
platforms: []
developers: ["BioWare"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# BioWare TXB textures

Textures of games by BioWare, with nearly the same header as [BioWare TPC textures](../b/bioware-tpc.md) but other numbers for the kinds of pixels.

## How to recognise it

There is no signature. The byte at offset 12 is 4, 9, 10 or 12.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [xoreos](https://github.com/xoreos/xoreos) | reads the four kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [xoreos, `txb.cpp`](https://github.com/xoreos/xoreos/blob/6774724d5c05e09ce0d01e00b8b62f956ddcb74b/src/graphics/images/txb.cpp): the whole layout

## Samples

None recorded yet.

## Original software

- [Star Wars: Knights of the Old Republic](https://archive.org/details/Nova_StarWarsKOTORUSA), BioWare, four discs, for Windows
- [Jade Empire Special Edition](https://archive.org/details/jade-empire_202510), 2007, for Windows

The source used here doesn't name the games, and the file list of Jade Empire shows no `.txb` file outside its archives. So these two games by BioWare are only leads.

## Related formats

- [BioWare TPC textures](../b/bioware-tpc.md): the form with a text at the end and cube maps

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of bytes of the pixels |
| 4 | 4 | a floating-point number, meaning not known |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 1 | kind of pixels |
| 13 | 1 | number of sizes (mipmaps) |
| 14 | 2 | meaning not known: 257 with the kinds 10 and 12, perhaps 256 with kind 9 |
| 16 | 4 | a floating-point number, meaning not known |
| 20 | 108 | not used |
| 128 | | pixels, largest size first |

| Kind | Pixels |
|---|---|
| 4 | blue, green, red, opacity, in swizzled order |
| 9 | 8 bits of grey, in swizzled order |
| 10 | DXT1 |
| 12 | DXT5 |

"Swizzled" means that the bits of the column and the row are mixed to give the place of a pixel. xoreos does this only if the width is a power of 2. The text with hints for the game (TXI) may follow after the pixels.

## Open questions and notes

- xoreos doesn't name the games these files come from.
- In TPC the same number 12 means pixels without packing; here it means DXT5.

## Sources

- Date: no source
- [xoreos, `txb.cpp`](https://github.com/xoreos/xoreos/blob/6774724d5c05e09ce0d01e00b8b62f956ddcb74b/src/graphics/images/txb.cpp)
