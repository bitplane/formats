---
id: edge-of-reality-texture
name: "TXFL/LFXT texture (The Urbz, The Sims 2, Pitfall)"
also_known_as: ["LFXT", "TXFL"]
kinds: ["raster", "texture"]
extensions: ["txfl", "tgq"]
mime_types: []
platforms: ["Xbox", "GameCube", "PlayStation 2", "Windows", "Wii"]
developers: ["Edge of Reality", "Maxis"]
first_released: "<=2004"
date_basis: "sourced limit: the year of the first two games"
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

# TXFL/LFXT texture (The Urbz, The Sims 2, Pitfall)

Textures of several console games of 2004 and later: Pitfall: The Lost Expedition by Edge of Reality, and the console versions of The Urbz: Sims in the City and The Sims 2. The four letters at the start are the same in all of them, but the header is different in each game. No source says who made the format; the first two games are from the same time, and the letters and kinds of pixels are so alike that they seem to come from the same code.

## How to recognise it

The file starts with `TXFL` or `LFXT`. Which one it is depends on the byte order: the four letters are one number. In The Sims 2 for Xbox, `LFXT` stands at offset 4 instead.

## Versions and variants

| Game | Start | Byte order |
|---|---|---|
| Pitfall: The Lost Expedition | `TXFL` or `LFXT` at 0, name directly after it | both |
| The Urbz, Xbox | `TXFL` at 0, a version and a length before the name | low byte first |
| The Urbz, GameCube | `LFXT` at 0, a version and a length before the name | high byte first |
| The Sims 2, Xbox | `LFXT` at 4, the length of the name before the name | low byte first |

## What opens it

| Program | What it does |
|---|---|
| [TexConvert, part of Helco's Pitfall tools](https://github.com/Helco/Pitfall) | converts the textures of Pitfall: The Lost Expedition for all computers and consoles to PNG, DDS and other formats |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the Xbox textures of The Urbz and The Sims 2 and the GameCube textures of The Urbz |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Pitfall tools, `TextureHeader.cs`](https://github.com/Helco/Pitfall/blob/5f1b9412d760bb99e2ab48410e8f9b52932e1025/TexConvert/TextureHeader.cs): the header in Pitfall
- [Pitfall tools, `TexConvert.cs`](https://github.com/Helco/Pitfall/blob/5f1b9412d760bb99e2ab48410e8f9b52932e1025/TexConvert/TexConvert.cs): the kinds of pixels in Pitfall and the order of the tiles
- [Pitfall tools, the `Formats` folder](https://github.com/Helco/Pitfall/tree/5f1b9412d760bb99e2ab48410e8f9b52932e1025/TexConvert/Formats): each kind of pixels
- [Game Extractor, `Viewer_ARC_14_TXFL_TXFL.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ARC_14_TXFL_TXFL.java): the Xbox textures
- [Game Extractor, `Viewer_ARC_15_TXFL_LFXT.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ARC_15_TXFL_LFXT.java): the GameCube textures

## Samples

None recorded yet.

## Original software

- Pitfall: The Lost Expedition: [PlayStation 2](https://archive.org/details/pitfall-the-lost-expedition_202304) (2004), [Windows](https://archive.org/details/PitfallTheLostExpeditionPC2004) (2004)
- The Urbz: Sims in the City: [PlayStation 2](https://archive.org/details/urbzsimsps2roms), [GameCube](https://archive.org/details/urbzsimsgcroms) (2004)
- The Sims 2: [Xbox](https://archive.org/details/thesims2xboxroms), [PlayStation 2](https://archive.org/details/thesims2ps2usa), [GameCube](https://archive.org/details/thesims2gcroms) (2005)

None of them was opened for this page.

## Related formats

None known.

## Technical specification

In all variants the name ends with a zero byte and isn't filled up, and the bottom row of the picture comes first.

**The Urbz, from the start:**

| Size | Meaning |
|---|---|
| 4 | `TXFL` or `LFXT` |
| 4 | 8, meaning not known |
| 4 | length of the file less 12; 0 in textures inside a BIGF archive |
| 8 | only in textures inside a BIGF archive: 0 |
| any | name |
| 8 | 0 |
| 4 | meaning not known |
| 4 | 0 |

**The Sims 2, from the start:**

| Size | Meaning |
|---|---|
| 4 | meaning not known |
| 4 | `LFXT` |
| 4 | -1 |
| 4 | length of the name with its zero byte |
| any | name |
| 4 | length of the rest of the file |
| 8 | 0 |
| 4 | meaning not known |
| 4 | 0 |

**Both go on with:**

| Size | Meaning |
|---|---|
| 2 | width |
| 2 | height |
| 2 | 0 or 256, meaning not known |
| 2 | number of sizes; 0 means one |
| 2 | code of the pixel kind: 143 with DXT3, 140 with 32-bit pixels |
| 2 | kind of pixels |
| 4 | 0 |
| | pixels |

The kinds the reader knows on the Xbox:

| Value | Pixels |
|---|---|
| 4 | DXT1 |
| 8 | DXT3 |
| 16 | 16 bits: 5 each for red, green and blue and 1 for opacity, in swizzled order |
| 32 | 32 bits: red, green, blue, opacity, in swizzled order |
| 8200 | 8 bits, in swizzled order; after the pixels of all sizes come 256 colours of red, green, blue, opacity |

Swizzled means the order in which the Xbox keeps textures: the bits of x and y take turns in the pixel number. Textures inside a BIGF archive are neither swizzled nor upside down. On the GameCube the reader knows one kind, 32 bits in the usual tiles of 4 × 4 pixels of that console.

**Pitfall: The Lost Expedition:**

| Size | Meaning |
|---|---|
| 4 | `TXFL` or `LFXT` |
| any | name |
| 2 | kind of pixels |
| 2 | width |
| 2 | height |
| 1 | kind of the palette on the GameCube: 5 = RGB5A3, 6 = grey and opacity |
| 3 | meaning not known |
| 4 | flags; bit 5 is set if there are smaller sizes |
| 2 | number of sizes |
| 4 | meaning not known |
| | pixels, then the palette if there is one |

| Kind | Used on | Pixels |
|---|---|---|
| 0x048E | Windows | DXT1 |
| 0x0890 | Windows | DXT3 |
| 0x088D | Windows | 8 bits with a palette |
| 0x208C | Windows | 32 bits |
| 0x0120 | GameCube, Wii | 32 bits: red, green, blue, opacity, without tiles |
| 0x8304 | GameCube, Wii | 4 bits with a palette, tiles of 8 × 8, high half first |
| 0x8408 | GameCube, Wii | 8 bits with a palette |
| 0x8104 | GameCube, Wii | CMPR, the console's DXT1 |
| 0x8804 | GameCube, Wii | two CMPR pictures: the colours in all sizes, then one whose green is the opacity |
| 0x8904, 0x8A08 | GameCube, Wii | 4 or 8 bits with two palettes: the first gives red and green, the second blue and opacity |
| 0x2001 | PlayStation 2 | 32 bits; opacity 128 is solid |
| 0x0400, 0x0800 | PlayStation 2 | 4 or 8 bits with a palette |

On the GameCube and Wii the palette stands at the end of the pixel data, after all smaller sizes, and its numbers have the high byte first.

## Open questions and notes

- One half of each kind in Pitfall looks like the bits per pixel (4, 8, 0x20 = 32) and the other like a code (0x8E, 0x90, 0x8C). The Xbox files of the Sims games seem to store the same two numbers apart: code 143 or 140 and then 8 or 32. This comes from comparing the readers, no source says it.
- The readers disagree about the 32-bit textures of the GameCube: they are in tiles in The Urbz, and in plain rows in Pitfall.
- One search for other readers found these two, and [DolphinTextureExtraction-tool](https://github.com/Venomalia/DolphinTextureExtraction-tool), which names the Pitfall tools as its reference for LFXT.

## Sources

- Date: <https://en.wikipedia.org/wiki/Pitfall:_The_Lost_Expedition> and <https://en.wikipedia.org/wiki/The_Urbz:_Sims_in_the_City>
- <https://en.wikipedia.org/wiki/Pitfall:_The_Lost_Expedition>
- <https://en.wikipedia.org/wiki/The_Urbz:_Sims_in_the_City>
- [Pitfall tools, `TextureHeader.cs`](https://github.com/Helco/Pitfall/blob/5f1b9412d760bb99e2ab48410e8f9b52932e1025/TexConvert/TextureHeader.cs)
- [Pitfall tools, `TexConvert.cs`](https://github.com/Helco/Pitfall/blob/5f1b9412d760bb99e2ab48410e8f9b52932e1025/TexConvert/TexConvert.cs)
- [Pitfall tools, the `Formats` folder](https://github.com/Helco/Pitfall/tree/5f1b9412d760bb99e2ab48410e8f9b52932e1025/TexConvert/Formats)
- [Game Extractor, `Viewer_ARC_14_TXFL_TXFL.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ARC_14_TXFL_TXFL.java)
- [Game Extractor, `Viewer_ARC_15_TXFL_LFXT.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ARC_15_TXFL_LFXT.java)
