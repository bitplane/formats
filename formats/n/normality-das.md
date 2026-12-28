---
id: normality-das
name: "Normality DAS textures"
also_known_as: ["DASP"]
kinds: ["texture"]
extensions: ["das"]
mime_types: []
platforms: ["DOS"]
developers: ["Gremlin Interactive"]
first_released: "<=1996"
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

# Normality DAS textures

Textures of the adventure game Normality for DOS: walls, objects and short animations with 256 colours. An animation has a full first picture and then only the changes.

## How to recognise it

The file starts with `DASP`. The number at 8 is 40.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the files and shows single pictures, sets of pictures and animations |
| [NormalityLib](https://github.com/EdvardPedersen/NormalityLib) | knows the header; it also unpacks the `.MGL` files in which the game keeps such data packed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_DAS_DASP_DASTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAS_DASP_DASTEX.java) and [`Plugin_DAS_DASP`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_DAS_DASP.java)
- NormalityLib: [`ndt.py`](https://github.com/EdvardPedersen/NormalityLib/blob/a9db7137f8309a1609a9d32bbd07e993d48e9dc4/ndt.py)

## Samples

None recorded yet.

## Original software

- [Normality](https://archive.org/details/normality_usa_pc) (Gremlin, 1996, DOS): the American disc
- [Normality](https://archive.org/details/Normality_1996_Gremlin_DE) (Gremlin, 1996, DOS): the German disc

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `DASP` |
| 4 | 4 | not known |
| 8 | 4 | place of the list, 40 |
| 12 | 4 | place of the palette |
| 16 | 4 | not known |
| 20 | 4 | place of the names |
| 24 | 4 | length of the names |
| 28 | 12 | not known |

The list goes from 40 to the palette. An entry has 8 bytes: the place of a texture, or 0, and 4 bytes that aren't known. The palette has 256 colours of red, green and blue, one byte each with values up to 63.

**Names.** After 4 unknown bytes there is an entry for each texture: its length (2 bytes), a number (2), and two texts, each ended by a zero.

**Single picture.** Flags, width and height, 2 bytes each, and then the pixels, one byte each. The picture is stored on its side: each run of "width" pixels is a column from top to bottom, and the columns go from left to right.

**Animation.** The flag 100 (hexadecimal) is set:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | flags |
| 2 | 2 | width |
| 4 | 2 | height |
| 6 | 4 | length |
| 10 | 2 | place of the first picture |
| 12 | 2 | number of frames |
| 14 | 2 | −1 |
| 16 | 1 | speed |
| 17 | 1 | not known |
| 18 | 4 each | places of the other frames, plus 10; 0 for none |

The first picture is a single picture as above. Each following frame changes the one before it. It is a chain of codes:

| Code | Meaning |
|---|---|
| 0 | a count and a colour: that many pixels of this colour |
| 1 to 127 | that many pixels follow |
| 128, then a number of 2 bytes | 0: the end; less than C000: go on by that many pixels; from C000 on: a colour follows, and the number less C000 is how many |
| 129 to 255 | go on by the code less 128 |

**Set of pictures.** In the third kind the pictures start at 32, each as a single picture and filled up to a multiple of 16 bytes.

## Open questions and notes

- Game Extractor doubles the palette values because the picture would be too dark otherwise. The limit of 63 is concluded from this.
- After the code 255 it looks at the next byte. If this is more than 128, it goes on only by that byte less 1. It isn't clear why.
- The code table is like the packing of Westwood, where 8000 to BFFF after 128 means pixels to copy. Game Extractor doesn't treat these values in a special way.
- How the packing of the `.MGL` files works isn't described here. The code of NormalityLib seems to copy a count byte as a pixel.

## Sources

- Date: <https://en.wikipedia.org/wiki/Normality_%28video_game%29>
- [`Viewer_DAS_DASP_DASTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAS_DASP_DASTEX.java)
- [`Plugin_DAS_DASP`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_DAS_DASP.java)
- [`ndt.py`](https://github.com/EdvardPedersen/NormalityLib/blob/a9db7137f8309a1609a9d32bbd07e993d48e9dc4/ndt.py)
