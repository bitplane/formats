---
id: summon-night-3-texture
name: "Summon Night texture"
also_known_as: ["Summon Night 3 texture", "Summon Night Granthese texture"]
kinds: ["texture"]
extensions: ["dat", "pac", "tex"]
mime_types: []
platforms: ["PlayStation 2"]
developers: ["Flight-Plan"]
first_released: "<=2003"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification"]
---

# Summon Night texture

Textures of the PlayStation 2 games Summon Night 3 and Summon Night Granthese, with 4 or 8 bits per pixel and palettes. Each picture and each palette has a block with commands for the console's graphics chip in front.

## How to recognise it

Files of Summon Night Granthese start with `tex` and a zero, then 516. The others have no signature.

## Versions and variants

| | Summon Night 3 | Sacred Blaze | Summon Night Granthese |
|---|---|---|---|
| Start | 0, 1 or 3, and the number of pictures, 2 bytes each | 4 bytes 0 or `0000`, then 1,026 | `tex` and a zero, then 516 |
| Place of the pictures at | 4 | 24 | 24 |
| Place of the palettes at | 8 | 28 | 28 |

The game Sacred Blaze is by the same company, Flight-Plan.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the archives and shows the first picture of each texture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_DAT_103_DATTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_103_DATTEX.java) and [`Viewer_PAC_2_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAC_2_TEX.java) and [`Viewer_XDA_XDA_TEX_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_XDA_XDA_TEX_TEX.java) and [`Plugin_PAC_2`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_PAC_2.java)

## Samples

None recorded yet.

## Original software

- [Summon Night 3 and Summon Night Granthese](https://archive.org/details/sony_playstation2_s_part4), PlayStation 2, Japan, disc images in a big collection

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The places above have 4 bytes and are counted from the start of the file.

**Pictures.** Their number (4 bytes) and 12 zeroes. Then for each picture 144 bytes:

| Summon Night 3 | The others | Meaning |
|---|---|---|
| 0 | 0 | width (4 or 2 bytes) |
| 4 | 2 | height (4 or 2 bytes) |
| | 4 | two unknown numbers of 2 bytes; in Granthese width and height again |
| 8 | 8 | place of the pixels, counted from the start of the pictures |
| 12 | 12 | commands for the graphics chip |

**Palettes.** Their number (4 bytes) and 12 zeroes. Then 112 bytes for each: 8 (for 16 colours) or 16 (for 256 colours) in the first two bytes, the place of the colours at 8, counted from the start of the palettes, and more commands.

A colour has red, green, blue and opacity, one byte each. Full opacity is 128. With 256 colours, 8 to 15 and 16 to 23 have changed places in each group of 32. In 4-bit pixels the low half of a byte is the left one.

In Granthese, a place of 0 for the palettes means that the pixels have red, green, blue and opacity themselves.

## Open questions and notes

- One kind of file of Summon Night 3 starts with 3 and 4 (4 bytes each). It has 32 more bytes in front of all this, and all places are counted from there.
- In Granthese the reader finds the pixels behind the last palette block, and the colours behind the pixels, and doesn't use the places. It is not clear if this is always so.
- The commands contain the numbers 80, 81, 82 and 83. These are the numbers of the chip's registers for sending a picture.
- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Summon_Night_3>
- [`Viewer_DAT_103_DATTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_103_DATTEX.java)
- [`Viewer_PAC_2_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAC_2_TEX.java)
- [`Viewer_XDA_XDA_TEX_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_XDA_XDA_TEX_TEX.java)
- [`Plugin_PAC_2`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_PAC_2.java)
