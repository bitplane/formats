---
id: ritual-ftx
name: "Ritual Entertainment texture (FTX)"
also_known_as: ["FTX", "FAKK 2 texture"]
kinds: ["texture"]
extensions: ["ftx"]
mime_types: []
platforms: ["Windows", "Linux", "Classic Mac OS"]
developers: ["Ritual Entertainment"]
first_released: "2000"
date_basis: "sourced: release of Heavy Metal: F.A.K.K. 2, Wikipedia"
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

# Ritual Entertainment texture (FTX)

Textures of the game Heavy Metal: F.A.K.K. 2 (2000) by Ritual Entertainment. A file is a header of 12 bytes and plain 32-bit pixels.

## How to recognise it

There is no mark. The file size must be width × height × 4 + 12, and the third number must be 0 or 1.

## Versions and variants

No variants are known.

## What opens it

| Program | What it does |
|---|---|
| [DevIL](https://github.com/DentonW/DevIL/blob/6f3d5e9bc5d173f56060fc8e14bed35c8edcfdcc/DevIL/src-IL/src/il_ftx.cpp) | library that reads many picture formats |
| [Unity3D BSP Importer](https://github.com/wfowler1/Unity3D-BSP-Importer/blob/800c5f21c6c1930bf80b934f09aa2c4ea01fbd8c/Runtime/Util/FTXLoader.cs) | loads maps and textures of Quake-like games into Unity |
| [Spearmint](https://github.com/clover-moe/spearmint/blob/c48bdf60e66d25b391f2be02a5b91c98b3464ce1/code/renderercommon/tr_image_ftx.c) | game engine based on Quake III Arena |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ftxconvert.c](https://github.com/a1batross/fakk2-sdk/blob/445026040df3131e5ee696b1675370269b363818/source/utils/ftxconvert/ftxconvert.c) and [imagelib.c](https://github.com/a1batross/fakk2-sdk/blob/445026040df3131e5ee696b1675370269b363818/source/utils/common/imagelib.c), the maker's own tool and reader from the game's development kit
- [il_ftx.cpp](https://github.com/DentonW/DevIL/blob/6f3d5e9bc5d173f56060fc8e14bed35c8edcfdcc/DevIL/src-IL/src/il_ftx.cpp), reader in DevIL
- [tr_image_ftx.c](https://github.com/clover-moe/spearmint/blob/c48bdf60e66d25b391f2be02a5b91c98b3464ce1/code/renderercommon/tr_image_ftx.c), reader in Spearmint
- [FTXLoader.cs](https://github.com/wfowler1/Unity3D-BSP-Importer/blob/800c5f21c6c1930bf80b934f09aa2c4ea01fbd8c/Runtime/Util/FTXLoader.cs), reader in Unity3D BSP Importer

## Samples

None recorded yet.

## Original software

- ftxconvert (FTX to TGA) and tgaconvert (TGA to FTX), in the maker's [development kit](https://github.com/a1batross/fakk2-sdk/blob/445026040df3131e5ee696b1675370269b363818/readme.txt)

## Related formats

- [TGA](../t/tga.md): what the maker's tools convert to and from

## Technical specification

Numbers have the low byte first.

| Offset | Size | Content |
|---|---|---|
| 0 | 4 | width |
| 4 | 4 | height |
| 8 | 4 | 1 if the transparency is used, otherwise 0 |
| 12 | | pixels: red, green, blue, alpha, 1 byte each; the top row first; not packed |

There are always 4 bytes per pixel, also when the third number is 0. The maker's converter then leaves the fourth byte out and writes a TGA file with 24 bits.

## Open questions and notes

- The Unity importer's comments say that American McGee's Alice uses the format too.

## Sources

- Date: [Wikipedia: Heavy Metal: F.A.K.K. 2](https://en.wikipedia.org/wiki/Heavy_Metal:_F.A.K.K._2)
- [ftxconvert.c](https://github.com/a1batross/fakk2-sdk/blob/445026040df3131e5ee696b1675370269b363818/source/utils/ftxconvert/ftxconvert.c)
- [imagelib.c](https://github.com/a1batross/fakk2-sdk/blob/445026040df3131e5ee696b1675370269b363818/source/utils/common/imagelib.c)
- [il_ftx.cpp](https://github.com/DentonW/DevIL/blob/6f3d5e9bc5d173f56060fc8e14bed35c8edcfdcc/DevIL/src-IL/src/il_ftx.cpp)
- [tr_image_ftx.c](https://github.com/clover-moe/spearmint/blob/c48bdf60e66d25b391f2be02a5b91c98b3464ce1/code/renderercommon/tr_image_ftx.c)
- [FTXLoader.cs](https://github.com/wfowler1/Unity3D-BSP-Importer/blob/800c5f21c6c1930bf80b934f09aa2c4ea01fbd8c/Runtime/Util/FTXLoader.cs)
