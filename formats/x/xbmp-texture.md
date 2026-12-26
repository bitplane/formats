---
id: xbmp-texture
name: "XBMP texture"
also_known_as: ["XBMP", "ENVMAP"]
kinds: ["raster", "texture"]
extensions: ["xbmp", "envmap"]
mime_types: []
platforms: ["Windows"]
developers: ["Inevitable Entertainment"]
first_released: "<=2001"
date_basis: "sourced limit: the copyright line of the maker's tool"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# XBMP texture

Pictures and textures of the engine by Inevitable Entertainment, used in the games Area 51 (2005) and The Hobbit. In the PC games they lie in archives that start with `SFDX`. The source code of Area 51 is public, with the code that reads and writes this format.

## How to recognise it

There is no signature. The first two numbers and 32 add up to the length of the file. This was checked with 14 pictures from the source code of Area 51.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [xbmpTool](https://github.com/ProjectDreamland/area51/blob/dfaa140222e8918c47b844af15dd10150b05a9a9/Apps/xbmpTool/xbmpTool.cpp) | the maker's own tool: turns other pictures into XBMP in any of its pixel formats, builds levels, and writes TGA |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | has one reader for each of the two games; the one for The Hobbit knows more pixel formats |

This comes from the tools' own source. The programs have not been run.

## Documentation

- [`x_bitmap_io.cpp`](https://github.com/ProjectDreamland/area51/blob/dfaa140222e8918c47b844af15dd10150b05a9a9/xCore/x_files/Implementation/x_bitmap_io.cpp) and [`x_bitmap.hpp`](https://github.com/ProjectDreamland/area51/blob/dfaa140222e8918c47b844af15dd10150b05a9a9/xCore/x_files/x_bitmap.hpp), from the source code of Area 51: the maker's code for loading and saving, and the full list of pixel formats
- [Game Extractor, `Viewer_000_SFDX_XBMP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_000_SFDX_XBMP.java): the header with levels and formats, from The Hobbit
- [Game Extractor, `Viewer_DFS_SFDX_XBMP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DFS_SFDX_XBMP.java): the same header with one format, from Area 51

## Samples

- [Notices shown at the start of Area 51](https://github.com/ProjectDreamland/area51/tree/dfaa140222e8918c47b844af15dd10150b05a9a9/Apps/GameApp/media), 14 pictures, and [the splash picture](https://github.com/ProjectDreamland/area51/blob/dfaa140222e8918c47b844af15dd10150b05a9a9/Apps/GameApp/splash.xbmp)

## Original software

- [`xbmpTool.exe`](https://github.com/ProjectDreamland/area51/blob/dfaa140222e8918c47b844af15dd10150b05a9a9/Apps/GameApp/media/xbmpTool.exe), the maker's converter as a finished program, with [a batch file that shows how it was used](https://github.com/ProjectDreamland/area51/blob/dfaa140222e8918c47b844af15dd10150b05a9a9/Apps/GameApp/media/build_xbmps.bat)
- [Area 51 source code](https://github.com/ProjectDreamland/area51/tree/dfaa140222e8918c47b844af15dd10150b05a9a9), an unofficial release by its own words
- [Area 51 for PC, PlayStation 2 and Xbox](https://archive.org/details/area51-livbs_20221102) and [a prototype of 25 February 2005](https://archive.org/details/Area51Feb252005prototype) at the Internet Archive

The programs were not run for this page.

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, the low byte first.

| Offset | Meaning |
|---|---|
| 0 | length of the pixels, with the list of levels if there is one |
| 4 | length of the palette, 0 if there is none |
| 8 | width |
| 12 | height |
| 16 | width of a row as stored, in pixels; it can be larger than the width |
| 20 | flags, see below |
| 24 | number of levels less 1 |
| 28 | pixel format |
| 32 | pixels, or the list of levels |

After the pixels comes the palette, if there is one.

If the number at 24 isn't 0, a list of the levels starts at 32, with 8 bytes for each level, the full picture included:

| Size | Meaning |
|---|---|
| 4 | place of the level, counted from offset 32 |
| 2 | width |
| 2 | height |

| Flag (hex) | Meaning |
|---|---|
| 1 | the picture is valid |
| 2, 4 | the program owns the memory of the pixels, or of the palette; no meaning in a file |
| 100 | palette in the order of the PlayStation 2 |
| 200 | the two pixels in a byte have changed places, with 4 bits per pixel |
| 800 | pixels in the order of the GameCube |
| 1000 | pixels in the order of the Xbox |
| 2000 | used only while the Xbox game runs |

**Pixel formats in Area 51.** The names give the parts from the highest bit to the lowest. So ARGB with 32 bits is stored as blue, green, red, opacity. U stands for unused bits.

| Colours | Red first | Blue first |
|---|---|---|
| RGBA, RGBU, ARGB, URGB 8888 | 1, 2, 3, 4 | 13, 14, 15, 16 |
| RGB 888 | 5 | 17 |
| RGBA, ARGB 4444 | 6, 7 | 18, 19 |
| RGBA, RGBU 5551 | 8, 9 | 20, 21 |
| ARGB, URGB 1555 | 10, 11 | 22, 23 |
| RGB 565 | 12 | 24 |

With a palette the same twelve kinds of colour follow in the same order: 25 to 36 and 37 to 48 with 8 bits per pixel, 49 to 60 and 61 to 72 with 4 bits. The others are 73 DXT1, 74 DXT2, 75 DXT3, 76 DXT4, 77 DXT5 and 78 for 8 bits of opacity alone. The code says that DXT2 and DXT4 aren't supported.

**Pixel formats in The Hobbit,** as Game Extractor reads them:

| Format | Pixels |
|---|---|
| 3, 4 | 32 bits: blue, green, red, opacity |
| 17 | 24 bits, read as blue, green, red |
| 73 | DXT1 |
| 75 | 8 bits; the reader shows them as greys |
| 78 | DXT3 |

The top row comes first. In files from Area 51 the opacity can be 0 everywhere. It then has no meaning.

## Open questions and notes

- Game Extractor and the source code of Area 51 differ in three formats. The code has red first in the file for 17, DXT3 for 75 and opacity alone for 78; Game Extractor reads 17 with blue first, 75 as 8 bits and 78 as DXT3. Either the list was different in the older game, The Hobbit, or the reader is wrong. No file from that game was looked at.
- Game Extractor's reader for Area 51 doesn't look at the format. It always reads 32 bits per pixel from offset 32. The 14 sample pictures all have format 3.

## Sources

- Date and maker: the copyright line in [`xbmpTool.cpp`](https://github.com/ProjectDreamland/area51/blob/dfaa140222e8918c47b844af15dd10150b05a9a9/Apps/xbmpTool/xbmpTool.cpp)
- [`x_bitmap_io.cpp`](https://github.com/ProjectDreamland/area51/blob/dfaa140222e8918c47b844af15dd10150b05a9a9/xCore/x_files/Implementation/x_bitmap_io.cpp), [`x_bitmap.hpp`](https://github.com/ProjectDreamland/area51/blob/dfaa140222e8918c47b844af15dd10150b05a9a9/xCore/x_files/x_bitmap.hpp) and [`x_bitmap.cpp`](https://github.com/ProjectDreamland/area51/blob/dfaa140222e8918c47b844af15dd10150b05a9a9/xCore/x_files/Implementation/x_bitmap.cpp)
- [Area 51 source code, README](https://github.com/ProjectDreamland/area51/blob/dfaa140222e8918c47b844af15dd10150b05a9a9/README.md)
- [Game Extractor, `Viewer_000_SFDX_XBMP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_000_SFDX_XBMP.java)
- [Game Extractor, `Viewer_DFS_SFDX_XBMP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DFS_SFDX_XBMP.java)
