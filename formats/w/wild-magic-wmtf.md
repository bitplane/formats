---
id: wild-magic-wmtf
name: "Wild Magic texture (WMTF)"
also_known_as: ["Wild Magic Texture File", "WMTF"]
kinds: ["texture"]
extensions: ["wmtf"]
mime_types: []
platforms: ["Windows"]
developers: ["Geometric Tools"]
first_released: "<=2011"
date_basis: "sourced limit: the file version 5.0.1 of `Wm5Texture.cpp` is from 2011"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples", "a second reader"]
---

# Wild Magic texture (WMTF)

The texture files of version 5 of the 3D engine Wild Magic by David Eberly of Geometric Tools. They are a copy of the texture object in memory, with a head of fixed size.

## How to recognise it

There is no signature. The head has 376 bytes, so a plain picture with 4 bytes for each pixel is 376 + 4 × width × height bytes long.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Wild Magic 5](https://github.com/zhouxs1023/WildMagic/blob/690e325cf12065e7d4dff6df358e01b1b3c1fcee/LibGraphics/Resources/Wm5Texture.cpp) (C++) | the engine itself reads and writes them |
| [BmpToWmtf](https://github.com/zhouxs1023/WildMagic/blob/690e325cf12065e7d4dff6df358e01b1b3c1fcee/Tools/BmpToWmtf/BmpToWmtf.cpp) (C++, Windows) | a tool of the engine that turns a BMP file into a WMTF file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Wild Magic 5: [`Wm5Texture.cpp`](https://github.com/zhouxs1023/WildMagic/blob/690e325cf12065e7d4dff6df358e01b1b3c1fcee/LibGraphics/Resources/Wm5Texture.cpp), [`Wm5Texture.h`](https://github.com/zhouxs1023/WildMagic/blob/690e325cf12065e7d4dff6df358e01b1b3c1fcee/LibGraphics/Resources/Wm5Texture.h), [`Wm5Texture2D.cpp`](https://github.com/zhouxs1023/WildMagic/blob/690e325cf12065e7d4dff6df358e01b1b3c1fcee/LibGraphics/Resources/Wm5Texture2D.cpp), [`Wm5TextureCube.cpp`](https://github.com/zhouxs1023/WildMagic/blob/690e325cf12065e7d4dff6df358e01b1b3c1fcee/LibGraphics/Resources/Wm5TextureCube.cpp) and [`Wm5Color.cpp`](https://github.com/zhouxs1023/WildMagic/blob/690e325cf12065e7d4dff6df358e01b1b3c1fcee/LibGraphics/DataTypes/Wm5Color.cpp)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Wild Magic image (WMIF)](../w/wild-magic-wmif.md): the format of the versions before

## Technical specification

All numbers of the head are 4 bytes long, with the low byte first.

| Offset | Count | Meaning |
|---|---|---|
| 0 | 1 | kind of pixels |
| 4 | 1 | 0 one dimension, 1 flat picture, 2 three dimensions, 3 cube |
| 8 | 1 | use: 0 fixed, 1 changing, 2 render target, 3 depth buffer, 4 texture |
| 12 | 1 | number of sizes (mipmap levels) |
| 16 | 1 | number of dimensions, 2 for a cube |
| 20 | 16 | width of each level |
| 84 | 16 | height of each level |
| 148 | 16 | depth of each level |
| 212 | 16 | bytes of each level |
| 276 | 1 | bytes of all levels |
| 280 | 16 | position of each level within the pixels |
| 344 | 8 | free for the user |

The pixels follow at 376, the largest level first. A cube has six sides. The total counts all six, the bytes of a level only one.

| Kind | Pixel |
|---|---|
| 1 | 2 bytes: 5 bits red, 6 green, 5 blue |
| 2 | 2 bytes: 1 bit alpha, 5 red, 5 green, 5 blue |
| 3 | 2 bytes: 4 bits each for alpha, red, green, blue |
| 4 | alpha, 1 byte |
| 5 | brightness, 1 byte |
| 6 | brightness, alpha |
| 7 | blue, green, red |
| 8 | blue, green, red, alpha |
| 9 | red, green, blue, alpha |
| 10 | brightness, 2 bytes |
| 11 | red, green, 2 bytes each |
| 12 | red, green, blue, alpha, 2 bytes each |
| 13, 14, 15 | 1, 2 or 4 floating point numbers of 2 bytes |
| 16, 17, 18 | 1, 2 or 4 floating point numbers of 4 bytes |
| 19, 20, 21 | DXT1, DXT3, DXT5: packed blocks of 4 × 4 pixels |
| 22 | depth and stencil, 4 bytes |

In kinds 1 to 3 blue has the lowest bits. Kinds 16 to 18 and 22 can have one level only.

## Open questions and notes

- BmpToWmtf always writes kind 8 with one level. It copies the rows in the order of the BMP file, and that order starts at the bottom in most BMP files.
- The linked copy of the engine was put on GitHub by another person. The code has the Boost licence.
- A search of GitHub found no reader outside the engine.

## Sources

- [`Wm5Texture.cpp`](https://github.com/zhouxs1023/WildMagic/blob/690e325cf12065e7d4dff6df358e01b1b3c1fcee/LibGraphics/Resources/Wm5Texture.cpp)
- [`Wm5Texture.h`](https://github.com/zhouxs1023/WildMagic/blob/690e325cf12065e7d4dff6df358e01b1b3c1fcee/LibGraphics/Resources/Wm5Texture.h)
- [`Wm5Texture2D.cpp`](https://github.com/zhouxs1023/WildMagic/blob/690e325cf12065e7d4dff6df358e01b1b3c1fcee/LibGraphics/Resources/Wm5Texture2D.cpp)
- [`Wm5TextureCube.cpp`](https://github.com/zhouxs1023/WildMagic/blob/690e325cf12065e7d4dff6df358e01b1b3c1fcee/LibGraphics/Resources/Wm5TextureCube.cpp)
- [`Wm5Color.cpp`](https://github.com/zhouxs1023/WildMagic/blob/690e325cf12065e7d4dff6df358e01b1b3c1fcee/LibGraphics/DataTypes/Wm5Color.cpp)
