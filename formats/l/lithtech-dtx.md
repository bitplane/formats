---
id: lithtech-dtx
name: "LithTech DTX texture"
also_known_as: ["DTX"]
kinds: ["raster", "texture"]
extensions: ["dtx"]
mime_types: []
platforms: ["Windows", "PlayStation 2"]
developers: []
first_released: "<=1998"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# LithTech DTX texture

The texture format of the LithTech engine. Games that use it include Blood 2, KISS Psycho Circus, Alien vs. Predator 2 and Mysterious Journey II (Schizm II).

## How to recognise it

The first four bytes are zero in most files. The next four are a negative number: −5, −3 or −2, so `FB FF FF FF`, `FD FF FF FF` or `FE FF FF FF`.

## Versions and variants

| Version | Header | Pixels |
|---|---|---|
| −2 | 36 bytes | 8 bits with palette; LithTech 1.0, Blood 2 (1998) |
| −3 | 164 bytes | 8 bits with palette; LithTech 1.5, KISS Psycho Circus (2000) |
| −5 | 164 bytes | many formats, see below |

## What opens it

| Program | What it does |
|---|---|
| [js-lithtech-parser](https://github.com/jerry4718/js-lithtech-parser) | reads DTX and other files of the engine |
| [DAT-Reader](https://github.com/burmaraider/DAT-Reader) | loads the textures for the maps it shows |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the largest level |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The engine's own code in ltjs, a further development of the released engine: [`dtxmgr.h`](https://github.com/bibendovsky/ltjs/blob/46aca1800c8b8d6761bc9314dcd8330f82c77998/engine/runtime/shared/src/dtxmgr.h), with the header, the flags and notes on each field, and [`dtxmgr.cpp`](https://github.com/bibendovsky/ltjs/blob/46aca1800c8b8d6761bc9314dcd8330f82c77998/engine/runtime/shared/src/dtxmgr.cpp)
- [js-lithtech-parser, `lithtech_dtx.rs`](https://github.com/jerry4718/js-lithtech-parser/blob/f2c1c02e70a9c00356d6b487617bcb45324a50ee/src/dtx/lithtech_dtx.rs): header, formats and sections
- [DAT-Reader, `DTX.cs`](https://github.com/burmaraider/DAT-Reader/blob/59706e9c2b7e7a49fd81a2bbf92923f106ad9c47/Assets/Scripts/DATv70/DTX.cs): header and flags
- [lithtools, `DTX.md`](https://github.com/nolffan/lithtools/blob/db7e5370365f583ed1724016eb486dff7e97ac7a/plugins/blender/docs/DTX.md): a written description of all versions; most commits of this repository are marked as written with Claude
- [qmfw, `image_dtx.c`](https://github.com/QuartermindGames/qmfw/blob/f6cb7deafed79493f3e297b0e4e08dab74359f8a/plcore/image/image_dtx.c): a small reader in C
- [Game Extractor, `Viewer_REZ_REZMGR_DTX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_REZ_REZMGR_DTX.java): the largest level, and a grey variant

## Samples

- [Eight textures of the level editor](https://github.com/jsj2008/lithtech/tree/0eab18289bed72879eddb648d3311075b108cf46/tools/DEdit/res), such as [`Light.dtx`](https://github.com/jsj2008/lithtech/blob/0eab18289bed72879eddb648d3311075b108cf46/tools/DEdit/res/Light.dtx), version −5

## Original software

[lithtech](https://github.com/jsj2008/lithtech/blob/0eab18289bed72879eddb648d3311075b108cf46/README.md) holds the source code of the Jupiter engine, which by its README was released under the GPL, with the maker's tools: [dtxutil](https://github.com/jsj2008/lithtech/tree/0eab18289bed72879eddb648d3311075b108cf46/tools/dtxutil), [DtxView](https://github.com/jsj2008/lithtech/tree/0eab18289bed72879eddb648d3311075b108cf46/tools/DtxView), [DtxOptimizer](https://github.com/jsj2008/lithtech/tree/0eab18289bed72879eddb648d3311075b108cf46/tools/DtxOptimizer) and a [preview for the Windows Explorer](https://github.com/jsj2008/lithtech/tree/0eab18289bed72879eddb648d3311075b108cf46/tools/DtxShellEx).

Games with such files at the Internet Archive:

- [Blood II: The Chosen](https://archive.org/details/blood-ii-the-chosen_202605) (1998)
- [The Operative: No One Lives Forever](https://archive.org/details/The_Operative_No_One_Lives_Forever_USA) (2000)
- [No One Lives Forever 2](https://archive.org/details/No_One_Lives_Forever_2_A_Spy_in_H.A.R.M.s_Way_USA) (2002)

None of them was opened for this page.

## Related formats

- [Fiberworks draft (DTX)](../f/fiberworks-dtx.md): a weaving format with the same ending
- [DirectDraw Surface](../d/directdraw-surface.md): uses the same DXT blocks
- [LithTech ABC](../l/lithtech-abc.md) and [LTB](../l/lithtech-ltb.md): the models, and [DAT](../l/lithtech-dat.md): the maps of the engine

## Technical specification

Numbers are stored with the low byte first. The header of versions −5 and −3:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | resource type, 0 |
| 4 | 4 | version, a signed number |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 2 | number of levels |
| 14 | 2 | number of sections after the pixels |
| 16 | 4 | flags |
| 20 | 4 | flags for the game's own use |
| 24 | 1 | texture group |
| 25 | 1 | number of levels to use |
| 26 | 1 | pixel format |
| 27 | 1 | levels to leave out on cards without S3TC |
| 28 | 1 | levels to leave out in menus |
| 29 | 1 | priority |
| 30 | 4 | scale of the detail texture, a float; the engine adds 1 to it, so 0 means 1 |
| 34 | 2 | angle of the detail texture in degrees |
| 36 | 128 | command string |

Version −2 has only the first 36 bytes.

Flags:

| Bit | Meaning |
|---|---|
| 0 | has colours of full brightness |
| 1 | prefer 16 bits |
| 2 | levels are allocated; a mark for running programs, not meant for files |
| 3 | sections are written in the corrected way; without it no sections are read |
| 5 | don't use a palette (versions −2 and −3) |
| 6 | don't keep a copy in main memory |
| 7 | prefer 4444 |
| 8 | prefer 5551 |
| 9 | the copy in main memory has 32 bits |
| 10 | cube map |
| 11 | bump map with 8 bits each for U and V |
| 12 | bump map with brightness |

Pixel formats in version −5:

| Number | Pixels |
|---|---|
| 0 | read as 3 |
| 1 | 8 bits with palette |
| 2 | 16 bits |
| 3 | 32 bits: blue, green, red, opacity |
| 4 | DXT1 |
| 5 | DXT3 |
| 6 | DXT5 |
| 7 | 8 bits, with the palette in a section |
| 8 | 24 bits |

The levels follow the header one after another, the largest first. Each has half the sides of the one before.

**Sections** come after the last level. Each has 15 bytes with its type, 10 with its name, 3 of padding, a length of 4 bytes and then its data.

| Type | Holds |
|---|---|
| `PALLETE32` (spelled like this) | 256 colours: blue, green, red, opacity |
| `CUBEMAPDATA` | five more faces: −x, +y, −y, +z, −z. The normal pixels are the +x face |
| `LIGHTDEFS` | settings for lights |

**Versions −2 and −3.** Eight bytes follow the header; they are only a key by which textures share a palette. Then come 256 colours of 4 bytes: unused, red, green, blue. After them follow the levels with one byte per pixel. If flag bit 1 is set, a mask for each level follows the last one. It has 4 bits per pixel, the first pixel in the low half.

## Open questions and notes

- Game Extractor has a grey variant for files whose width and height are both zero: it skips 6 bytes and then reads width, height and number of levels again. The other readers don't mention it.
- lithtools says that no known file has version −4.
- DAT-Reader explains flag bit 0 as shining parts with the opacity as mask. The engine's own code says only that the texture has colours of full brightness. Bit 2 is for the tools, by the same code.
- The engine's code gives bit 6 as never saved. It has a limit of 1,024 dots for a side and of 8 levels.

## Sources

- [ltjs, `dtxmgr.h`](https://github.com/bibendovsky/ltjs/blob/46aca1800c8b8d6761bc9314dcd8330f82c77998/engine/runtime/shared/src/dtxmgr.h)
- [lithtech, README](https://github.com/jsj2008/lithtech/blob/0eab18289bed72879eddb648d3311075b108cf46/README.md)
- [js-lithtech-parser, `lithtech_dtx.rs`](https://github.com/jerry4718/js-lithtech-parser/blob/f2c1c02e70a9c00356d6b487617bcb45324a50ee/src/dtx/lithtech_dtx.rs)
- [DAT-Reader, `DTX.cs`](https://github.com/burmaraider/DAT-Reader/blob/59706e9c2b7e7a49fd81a2bbf92923f106ad9c47/Assets/Scripts/DATv70/DTX.cs)
- [lithtools, `DTX.md`](https://github.com/nolffan/lithtools/blob/db7e5370365f583ed1724016eb486dff7e97ac7a/plugins/blender/docs/DTX.md)
- [qmfw, `image_dtx.c`](https://github.com/QuartermindGames/qmfw/blob/f6cb7deafed79493f3e297b0e4e08dab74359f8a/plcore/image/image_dtx.c)
- [Game Extractor, `Viewer_REZ_REZMGR_DTX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_REZ_REZMGR_DTX.java)
