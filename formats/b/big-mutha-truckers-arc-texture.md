---
id: big-mutha-truckers-arc-texture
name: "Big Mutha Truckers ARC texture"
also_known_as: []
kinds: ["texture"]
extensions: ["arc"]
mime_types: []
platforms: ["PlayStation 2", "Windows", "Xbox"]
developers: ["Eutechnyx"]
first_released: "<=2002"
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

# Big Mutha Truckers ARC texture

Textures of the games Big Mutha Truckers and Street Racing Syndicate. The versions for Windows, the Xbox and the PlayStation 2 each have a header of their own.

## How to recognise it

The archives start with `ARC0` (Big Mutha Truckers) or `ARCC` (Street Racing Syndicate). In both, a texture is an entry of kind 1. A texture has no signature of its own.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the `.arc` files of both games and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_ARC_ARC0_ARCTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ARC_ARC0_ARCTEX.java) and [`Viewer_ARC_ARCC_ARCTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ARC_ARCC_ARCTEX.java) and [`Plugin_ARC_ARC0`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_ARC_ARC0.java) and [`Plugin_ARC_ARCC`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_ARC_ARCC.java)

## Samples

None recorded yet.

## Original software

- [Big Mutha Truckers](https://archive.org/details/big-mutha-truckers_202402), Eutechnyx, a disc image
- [Big Mutha Truckers, test version](https://archive.org/details/BigMuthaTruckersApr292003prototype), 29 April 2003, for the Xbox
- [Street Racing Syndicate](https://archive.org/details/street-racing-syndicate-disc-1), 2004, for Windows

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**Windows and Xbox**, header of 20 bytes:

| Offset | Street Racing Syndicate, Windows | Big Mutha Truckers, Windows | Xbox |
|---|---|---|---|
| 0 | width | width | width and height, 2 bytes each |
| 4 | height | height | width and height again |
| 8 | number of sizes | number of sizes | number of sizes |
| 12 | not known | kind of pixels | kind of pixels |
| 16 | kind of pixels | not known | number of pixels |

| Kind | Pixels |
|---|---|
| 2 | 16 bits: blue in bits 0 to 4, green in 5 to 9, red in 10 to 14; in Z order |
| 6 | red, green, blue, opacity; in Z order |
| 12 or `DXT1` | DXT1 |
| 14 or `DXT3` | DXT3 |
| 25 | grey, 8 bits; in Z order |
| 26 | 16 bits: 4 bits each, from the highest: opacity, red, green, blue |
| 41 | number of palettes (4 bytes), the palettes (256 colours of red, green, blue, opacity), then the numbers of the colours |

**PlayStation 2:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | not known |
| 4 | 2 | height |
| 6 | 8 | not known |
| 14 | 2 | half of the width |
| 16 | 104 | not known |
| 120 | 4 | number of colours: 16, 256, or 1,024 for pictures without a palette |
| 124 | 12 | not known |
| 136 | | the colours: red, green, blue, opacity. 16 colours are filled up to 256 bytes |
| | 80 | not known |
| | | the pixels |

With 256 colours, in each group of 32 the colours 8 to 15 and 16 to 23 have changed places. The pixels with 4 or 8 bits lie in the order of the console's graphics memory ("swizzled"). For 4 bits the low half of a byte comes first. With 1,024 "colours", the pixels are red, green, blue and opacity in plain rows. The opacity goes to 128; the reader doubles it.

## Open questions and notes

- The reader reads as many colours as the number says, so 1,024 of them for pictures without a palette. What these 4,096 bytes hold isn't known.
- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Big_Mutha_Truckers>
- [`Viewer_ARC_ARC0_ARCTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ARC_ARC0_ARCTEX.java)
- [`Viewer_ARC_ARCC_ARCTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ARC_ARCC_ARCTEX.java)
- [`Plugin_ARC_ARC0`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_ARC_ARC0.java)
- [`Plugin_ARC_ARCC`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_ARC_ARCC.java)
