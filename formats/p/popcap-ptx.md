---
id: popcap-ptx
name: "PopCap PTX texture"
also_known_as: ["PTX", "RSB texture"]
kinds: ["raster", "texture"]
extensions: ["ptx"]
mime_types: []
platforms: ["iOS", "Android", "PlayStation 3", "Xbox 360", "Windows"]
developers: ["PopCap Games"]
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
needs: ["date", "samples"]
---

# PopCap PTX texture

Textures of games by PopCap, among them Plants vs. Zombies 2, Zuma's Revenge and Bejeweled 3. Most are inside `RSB` archives. There the texture has no header at all: size and pixel format are in a list of the archive.

## How to recognise it

A texture from an archive can't be recognised by itself. A separate file with a header starts with `1xtp`, or with `ptx1` if the high byte comes first.

## Versions and variants

- Without a header, from an `RSB` archive (`1bsr`, or `rsb1` with the high byte first)
- With a header of 32 bytes, as a separate file

## What opens it

| Program | What it does |
|---|---|
| [Liar](https://github.com/1wc10086/Liar) | reads and writes files with the header, and most formats |
| [PvZ2-Toolkit](https://github.com/xixi5522/PvZ2-Toolkit) | unpacks archives and their textures |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens archives and shows three of the formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Liar, `Ptx.cs`](https://github.com/1wc10086/Liar/blob/3fa400b96a4c0599a97aa1eff44608d57458ccd0/src/LiarUtil.Core/Texture/Ptx.cs): the header and all formats it knows
- [PvZ2-Toolkit, `code.rs`](https://github.com/xixi5522/PvZ2-Toolkit/blob/19227e004fc46daf70f22f56ae499312e57fceb9/formats/rsb-archive/src/ptx/format/code.rs): the list of format numbers
- [GameFileFormatsRE, `PopCap_Prime_ResourceStreamBundle.bt`](https://github.com/LolHacksRule/GameFileFormatsRE/blob/118e2aff1f87eb121a7af572cccd66d511d1c9f8/PopCap/GeneralPopCap/Prime/PopCap_Prime_ResourceStreamBundle.bt): a template for the archive with its texture list
- [Game Extractor, `Viewer_RSB_1BSR_PTX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RSB_1BSR_PTX.java) and [`Viewer_RSB_RSB1_PTX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RSB_RSB1_PTX.java): three formats, one of them in tiles

## Samples

None recorded yet.

## Original software

- [Plants vs. Zombies 2, version 8.6.1](https://archive.org/details/plants-vs-zombies-2-v-8.6.1) (Android)
- [Plants vs. Zombies 2, version 8.1.1](https://archive.org/details/plants-vs-zombies-2-v-8.1.1_202006) (Android)
- [Bejeweled 3](https://archive.org/details/Bejeweled3Setup) (2010, Windows)
- [Zuma's Revenge](https://archive.org/details/ZumasRevengeMacWindows) (2009, Windows and Mac): CD image
- [Zuma's Revenge HD 1.2](https://archive.org/details/com_popcap_ios_zumahd_1.2) (iOS)

## Related formats

- [V.Flash PTX](../v/v-flash-ptx.md) and [Crash Time 2 PTX texture](../c/crash-time-2-ptx.md): other formats with this ending
- [DirectDraw Surface](../d/directdraw-surface.md), [PVR Texture (Sega Dreamcast)](../p/pvr-texture.md): files for the same block formats

## Technical specification

**Header of a separate file.** Eight numbers of 4 bytes. The bytes of the first one show the byte order: `1xtp` means low byte first.

| Offset | Meaning |
|---|---|
| 0 | 0x70747831, the text "ptx1" |
| 4 | version |
| 8 | width |
| 12 | height |
| 16 | bytes per row |
| 20 | pixel format |
| 24 | length of the separate opacity, if any |
| 28 | kind of the opacity |

**Pixel formats**

| Number | Pixels |
|---|---|
| 0 | 32 bits; red, green, blue, opacity, or on Apple devices blue, green, red, opacity |
| 1 | 16 bits: 4 each |
| 2 | 16 bits: 5, 6, 5 |
| 3 | 16 bits: 5, 5, 5, 1 |
| 5 | DXT5 |
| 21, 22, 23 | as 1, 2, 3, but in tiles of 32 × 32 pixels |
| 30 | PVRTC with 4 bits per pixel; in the Chinese version of Plants vs. Zombies 2 it is ETC1 with a palette for the opacity |
| 31 | PVRTC with 2 bits per pixel |
| 32 | ETC1 |
| 35, 36, 37 | DXT1, DXT3, DXT5 |
| 147 | ETC1, then the opacity |
| 148 | PVRTC with 4 bits per pixel, then 8 bits of opacity |
| 149 | 32-bit pixels, then the opacity |
| 150 | ETC1 with extra data (Liar only) |
| 160 to 163 | ASTC with blocks of 4 × 4, 5 × 5, 6 × 6, 8 × 8 |

PvZ2-Toolkit adds the numbers 200 to 210 for bare formats: 8-bit opacity, 8-bit grey, grey with opacity, 332, 888, 8888, 4444 and 1555.

The 16-bit pixels are read with the low byte first. Red is in the highest bits, then green and blue. The opacity, if there is one, is in the lowest bits.

**Tiles.** The picture is cut into tiles of 32 × 32 pixels, from left to right and then down. Inside a tile the rows go from the top down. Width and height are rounded up to a multiple of 32 for this.

**Opacity from a palette.** The first byte is a number n.

- n = 0: each pixel has 1 bit, for 0 or 255.
- Otherwise n bytes follow. Each holds a value v of 0 to 15 and stands for v × 17. Then each pixel has an index of as many bits as n values need: 4 bits for 16 values, 1 bit for 2. If n is 1, no indices follow and all pixels have the same opacity.

The bits are read from the highest down.

In format 147 the opacity can also be 8 bits per pixel, or a second ETC1 picture of which only green counts. Liar knows two more kinds: a palette with up to 32 values of 5 bits, and a first byte of 0 or 1 that says whether 1 bit or 8 bits per pixel follow.

## Open questions and notes

- The writer in PvZ2-Toolkit puts the indices of a palette opacity in the other bit order than its reader. Liar reads and writes from the highest bit down.
- Format 5: Liar reads the blocks in Morton order, except in files with the high byte first, where they are in rows.
- With the high byte first, format 0 also occurs with rows filled up to 64 pixels.

## Sources

- Date: no source
- [Liar, `Ptx.cs`](https://github.com/1wc10086/Liar/blob/3fa400b96a4c0599a97aa1eff44608d57458ccd0/src/LiarUtil.Core/Texture/Ptx.cs)
- [PvZ2-Toolkit, `code.rs`](https://github.com/xixi5522/PvZ2-Toolkit/blob/19227e004fc46daf70f22f56ae499312e57fceb9/formats/rsb-archive/src/ptx/format/code.rs)
- [GameFileFormatsRE, `PopCap_Prime_ResourceStreamBundle.bt`](https://github.com/LolHacksRule/GameFileFormatsRE/blob/118e2aff1f87eb121a7af572cccd66d511d1c9f8/PopCap/GeneralPopCap/Prime/PopCap_Prime_ResourceStreamBundle.bt)
- [Game Extractor, `Viewer_RSB_1BSR_PTX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RSB_1BSR_PTX.java)
- [`Viewer_RSB_RSB1_PTX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RSB_RSB1_PTX.java)
