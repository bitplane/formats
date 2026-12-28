---
id: wrath-of-cortex-txm0
name: "Crash Bandicoot: The Wrath of Cortex texture"
also_known_as: ["TXM0", "TST0", "0MXT"]
kinds: ["raster", "texture"]
extensions: ["hgo", "gsc", "nus"]
mime_types: []
platforms: ["PlayStation 2", "Xbox", "GameCube"]
developers: ["Traveller's Tales"]
first_released: "<=2001"
date_basis: "sourced limit: the year of the game"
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

# Crash Bandicoot: The Wrath of Cortex texture

The textures inside the model files (`.hgo`) and scene files (`.gsc`, `.nus`) of the game Crash Bandicoot: The Wrath of Cortex. The layout differs a lot between the consoles.

## How to recognise it

Look for a block with the name `TXM0`, or `0MXT` where the letters are in reversed order. Another kind, read by Game Extractor for the PlayStation 2, has no name and starts with the width.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Traveler's Toolkit](https://github.com/Open-Travelers/travelers-toolkit) | shows the scenes of one early version of the game with their textures |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows 8-bit textures of both kinds, and the 24-bit and 32-bit ones of the PlayStation 2 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Traveler's Toolkit, `texture.cpp`](https://github.com/Open-Travelers/travelers-toolkit/blob/c22ef369c1c7d29b010d7c6096958639547167c2/src/nu/texture.cpp): all pixel formats of a `TXM0` block
- [Traveler's Toolkit, `scene.cpp`](https://github.com/Open-Travelers/travelers-toolkit/blob/c22ef369c1c7d29b010d7c6096958639547167c2/src/nu/scene.cpp): the blocks around it
- [Game Extractor, `Viewer_HGO_HGOF_TXM0_TXM0.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_HGO_HGOF_TXM0_TXM0.java): the block, and the kind without a name
- [XeNTaX forum backup, "HGO 3d file model help"](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/HGO%203d%20file%20model%20help_24751.md): notes on the GameCube files by users of the forum

## Samples

None recorded yet.

## Original software

- [Crash Bandicoot: The Wrath of Cortex, 21 September 2001](https://archive.org/details/CrashBandicootTheWrathOfCortex20010921): PlayStation 2, a disc from shortly before the release
- [Crash Bandicoot: The Wrath of Cortex, Europe](https://archive.org/details/crash-bandicoot-the-wrath-of-cortex-1): PlayStation 2, 2001, disc image

None of them was opened for this page.

## Related formats

None known.

## Technical specification

**The `TXM0` block.** All numbers have 4 bytes, the low byte first. In the GameCube files the numbers have the high byte first.

| Offset | Meaning |
|---|---|
| 0 | `TXM0` or `0MXT` |
| 4 | length of the block with these 8 bytes |
| 8 | pixel format |
| 12 | width |
| 16 | height |
| 20 | number of smaller levels; 1 means the same as 0. On the GameCube: length of the pixels |
| 24 | pixels, then the smaller levels, then the palette |

| Format | Pixels |
|---|---|
| 0, 1 | 16 bits; not read by the tools |
| 2 | 24 bits: blue, green, red |
| 3 | 32 bits: opacity, blue, green, red |
| 4 | 4 bits, the high half first, with a palette of 16 colours |
| 5 | 8 bits with a palette of 256 colours |
| 0x80 | GameCube: DXT1 |
| 0x81 | GameCube: RGB5A3, a 16-bit format of the console |
| 0x82 | GameCube: not known |

Colours in a palette have 4 bytes: opacity, blue, green, red. The GameCube stores its pixels in tiles; four tiles follow one another in the shape of a Z.

Several textures are kept in a block `TST0` (or `TST2`). Its first part, `TSH0`, holds their number.

**The kind without a name (PlayStation 2).** If the first number is 0, the header starts 8 bytes later.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | 1 |
| 4 | 2 | height |
| 6 | 6 | not known |
| 12 | 1 | 2 = 24 bits, 3 = 32 bits, otherwise 8 bits |
| 14 | 1 | 0 if the pixels are in the console's mixed order |
| 16 | 4 | 8 bits only: place of the second header, counted from offset 16 |

- 24 and 32 bits: the pixels start at offset 144, as red, green, blue and, with 32 bits, opacity.
- 8 bits: the palette starts at offset 128, as red, green, blue, opacity. It ends where the second header starts, so it can have fewer than 256 colours. The second header has 192 bytes. The pixels follow it.

The opacity in the palette is a signed byte. The reader doubles it, so that 127 is solid.

## Open questions and notes

- Game Extractor calls the number at offset 20 the length of the pixels for every console. Traveler's Toolkit uses it as the number of smaller levels.

## Sources

- [Traveler's Toolkit, `texture.cpp`](https://github.com/Open-Travelers/travelers-toolkit/blob/c22ef369c1c7d29b010d7c6096958639547167c2/src/nu/texture.cpp)
- [Traveler's Toolkit, `scene.cpp`](https://github.com/Open-Travelers/travelers-toolkit/blob/c22ef369c1c7d29b010d7c6096958639547167c2/src/nu/scene.cpp)
- [Game Extractor, `Viewer_HGO_HGOF_TXM0_TXM0.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_HGO_HGOF_TXM0_TXM0.java)
- [XeNTaX forum backup, "HGO 3d file model help"](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/HGO%203d%20file%20model%20help_24751.md)
- Date and maker: <https://en.wikipedia.org/wiki/Crash_Bandicoot:_The_Wrath_of_Cortex>
