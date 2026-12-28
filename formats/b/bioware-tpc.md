---
id: bioware-tpc
name: "BioWare TPC textures"
also_known_as: ["Star Wars: Knights of the Old Republic texture"]
kinds: ["raster", "texture", "animation"]
extensions: ["tpc"]
mime_types: []
platforms: ["Windows", "Xbox"]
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
needs: ["date", "samples", "documentation"]
---

# BioWare TPC textures

Textures of the games Star Wars: Knights of the Old Republic and its sequel. The file has a header of 128 bytes, the pixels with their smaller sizes, and at the end often a piece of text, called TXI, that says how the game should use the texture. Cube maps and animated textures are stored in the same form.

## How to recognise it

There is no signature. The width and height at offsets 8 and 10, a kind of 1, 2, 4 or 12 at offset 12 and 114 zero bytes from offset 14 on are good signs.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [xoreos](https://github.com/xoreos/xoreos) | reads all kinds, with cube maps, animations and the text at the end |
| [tga2tpc](https://github.com/ndixUR/tga2tpc) | makes TPC files from TGA pictures |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the largest size |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [xoreos, `tpc.cpp`](https://github.com/xoreos/xoreos/blob/6774724d5c05e09ce0d01e00b8b62f956ddcb74b/src/graphics/images/tpc.cpp): the whole layout
- [tga2tpc, `tpc.js`](https://github.com/ndixUR/tga2tpc/blob/758f3dbd155356408abc36508b1e10fa4a83f22a/tpc.js): a writer, with the fields of the header
- [Game Extractor, `Viewer_ERF_ERFV10_TPC.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ERF_ERFV10_TPC.java): a simpler reading

## Samples

None recorded yet.

## Original software

- [Star Wars: Knights of the Old Republic](https://archive.org/details/Nova_StarWarsKOTORUSA), BioWare, four discs, for Windows
- [Star Wars: Knights of the Old Republic for the Mac](https://archive.org/details/Star_Wars_Knights_of_the_Old_Republic), Aspyr, 2004
- [Star Wars: Knights of the Old Republic II](https://archive.org/details/Nova_KOTOR2_Asia), for Windows

None of them was opened for this page.

## Related formats

- [BioWare TXB textures](../b/bioware-txb.md): a close relative with other numbers for the kinds

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of bytes of the largest size of one picture, or 0 if the pixels aren't packed |
| 4 | 4 | a floating-point number; tga2tpc calls it alpha blending and writes 1.0 unless told otherwise |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 1 | kind of pixels |
| 13 | 1 | number of sizes (mipmaps) |
| 14 | 114 | 0 |
| 128 | | pixels, largest size first; each next size is half as wide and half as high, but at least 1 |
| after them | | text (TXI) up to the end of the file |

| Kind | Bytes at offset 0 are 0 | Otherwise |
|---|---|---|
| 1 | 8 bits of grey | |
| 2 | red, green, blue | DXT1 |
| 4 | red, green, blue, opacity | DXT5 |
| 12 | blue, green, red, opacity, in swizzled order if the width is a power of 2 | |

The bottom row comes first, as OpenGL has it.

**Cube maps:** the height is 6 times the width. The file then has six pictures, each followed by its own smaller sizes. xoreos swaps the first two sides and turns some of them after reading, which it says the games do too.

**Animated textures:** the text at the end has the line `proceduretype cycle` and the lines `numx`, `numy` and `fps`. The picture is then a grid of `numx` × `numy` frames, and xoreos reads the frames one after another, each with its own smaller sizes. The number of sizes at offset 13 isn't used for them.

## Open questions and notes

- For kind 1, xoreos adds the number of bytes up from the header as width × height for the first size, but uses 3 bytes for each pixel for the smaller ones, so grey textures with several sizes may not be read right.
- Game Extractor knows kind 2 as RGB and takes any other kind without packing as RGB with opacity.

## Sources

- Date: no source
- [xoreos, `tpc.cpp`](https://github.com/xoreos/xoreos/blob/6774724d5c05e09ce0d01e00b8b62f956ddcb74b/src/graphics/images/tpc.cpp)
- [tga2tpc, `tpc.js`](https://github.com/ndixUR/tga2tpc/blob/758f3dbd155356408abc36508b1e10fa4a83f22a/tpc.js)
- [Game Extractor, `Viewer_ERF_ERFV10_TPC.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ERF_ERFV10_TPC.java)
