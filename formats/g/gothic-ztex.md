---
id: gothic-ztex
name: "Gothic ZTEX texture"
also_known_as: ["ZTEX", "ZenGin texture"]
kinds: ["texture"]
extensions: ["tex"]
mime_types: []
platforms: ["Windows"]
developers: ["Piranha Bytes"]
first_released: "<=2001"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date"]
---

# Gothic ZTEX texture

The texture format of the ZenGin, the engine of the games Gothic and Gothic II. The games make these files from TGA pictures and keep them with names that end in `-C.TEX`.

## How to recognise it

`ZTEX`, then the number 0 with 4 bytes.

## Versions and variants

None recorded. The version number is always 0 in the sources.

## What opens it

| Program | What it does |
|---|---|
| [ZenKit](https://github.com/GothicKit/ZenKit/blob/f84cceb875e94c74d07174edbb20db1fc3efb2a0/src/Texture.cc) | a library that reads and writes the format |
| [Game Extractor](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_VDF_GOTHIC_TEX_ZTEX.java) | shows and writes textures of the kinds 6, 8, 10 and 12 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ZTEX File Reference](https://github.com/PhoenixTales/gothic-devkit/blob/0b81c1932d11fd212c877cb8fd4e4a85ab2584de/misc/ZTEX%20File%20Reference/ztex.txt): the header, the game's own converter and its faults
- [ZenKit, `Texture.cc`](https://github.com/GothicKit/ZenKit/blob/f84cceb875e94c74d07174edbb20db1fc3efb2a0/src/Texture.cc) and [`Texture.hh`](https://github.com/GothicKit/ZenKit/blob/f84cceb875e94c74d07174edbb20db1fc3efb2a0/include/zenkit/Texture.hh): the reader and the list of pixel formats
- [Game Extractor, `Viewer_VDF_GOTHIC_TEX_ZTEX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_VDF_GOTHIC_TEX_ZTEX.java): the biggest picture only

## Samples

- [erz.tex](https://github.com/GothicKit/ZenKit/blob/02789e47f24e0255116f6e7eeb8a312a1dd2440f/tests/samples/erz.tex) (10,948 bytes), a test file of ZenKit

## Original software

- [Gothic, demo, USA](https://archive.org/details/gothic-usa-demo): 2001, disc image
- [Gothic II: Gold Edition, USA](https://archive.org/details/gothic-ii-gold-edition-usa): 2005, images of the four discs
- [Gothic II: Gold Edition on Steam](https://store.steampowered.com/app/39510/): sold for Windows

The textures are not visible in the file lists.

## Related formats

[DirectDraw Surface](../d/directdraw-surface.md) uses the same compressed blocks. [TGA](../t/tga.md) is the format the game converts from.

## Technical specification

All numbers have 4 bytes, the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `ZTEX` |
| 4 | 4 | version, 0 |
| 8 | 4 | pixel format, see below |
| 12 | 4 | width |
| 16 | 4 | height |
| 20 | 4 | number of mipmaps, the full picture counted too. 0 means 1 |
| 24 | 4 | width that the texture has in the game |
| 28 | 4 | height that the texture has in the game |
| 32 | 4 | average colour: blue, green, red, alpha |
| 36 | 1,024 | only for format 9: 256 colours of 4 bytes |
| | | pixels of all mipmaps |

**The smallest mipmap comes first and the full picture last.** So the full picture is the last part of the file.

| Number | Pixels |
|---|---|
| 0 to 3 | 32 bits: B8G8R8A8, R8G8B8A8, A8B8G8R8, A8R8G8B8 |
| 4, 5 | 24 bits: B8G8R8, R8G8B8 |
| 6 | 16 bits: A4R4G4B4 |
| 7 | 16 bits: A1R5G5B5 |
| 8 | 16 bits: R5G6B5 |
| 9 | 8 bits with a palette |
| 10 to 14 | DXT1, DXT2, DXT3, DXT4, DXT5 |

For the formats with 16 bits the names give the channels from the highest bits to the lowest. For those with 24 and 32 bits, ZenKit takes the names as the order of the bytes: in A8B8G8R8 alpha is the first byte and red the last. A DXT mipmap takes at least one block, however small it is.

**The game's converter.** It picks the format from words in the path of the TGA file, such as `NOMIP`, `16BIT` or `32BIT`. Without them it takes DXT3 for pictures with alpha and DXT1 for others. Sides are scaled to powers of two. Mipmaps are made until the width or the height is 8 or less.

## Open questions and notes

- The reference lists faults of the converter. With 32 bits and alpha it says A8B8G8R8 in the header but stores A8R8G8B8. With the word `8BIT` and mipmaps, or with `32BIT` and mipmaps but no alpha, the small mipmaps are written into the big picture.
- Game Extractor takes the channels of the 16-bit formats in another order than ZenKit and the reference.

## Sources

- Date: [Wikipedia, Gothic](https://en.wikipedia.org/wiki/Gothic_(video_game)): the game came out in 2001. The format is at least as old
- [ZTEX File Reference](https://github.com/PhoenixTales/gothic-devkit/blob/0b81c1932d11fd212c877cb8fd4e4a85ab2584de/misc/ZTEX%20File%20Reference/ztex.txt)
- [ZenKit, `Texture.cc`](https://github.com/GothicKit/ZenKit/blob/f84cceb875e94c74d07174edbb20db1fc3efb2a0/src/Texture.cc)
- [`Texture.hh`](https://github.com/GothicKit/ZenKit/blob/f84cceb875e94c74d07174edbb20db1fc3efb2a0/include/zenkit/Texture.hh)
- [Game Extractor, `Viewer_VDF_GOTHIC_TEX_ZTEX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_VDF_GOTHIC_TEX_ZTEX.java)
