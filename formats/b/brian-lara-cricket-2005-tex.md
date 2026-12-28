---
id: brian-lara-cricket-2005-tex
name: "Brian Lara International Cricket 2005 TEX"
also_known_as: []
kinds: ["texture"]
extensions: ["tex"]
mime_types: []
platforms: ["PlayStation 2"]
developers: ["Codemasters"]
first_released: "<=2005"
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

# Brian Lara International Cricket 2005 TEX

Textures with 256 colours from the game Brian Lara International Cricket 2005. There is a short and a long header.

## How to recognise it

There is no signature for the short header. The long header starts with `PS2`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the game's `.bag` archives, shows the textures and can write them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_BAG_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BAG_TEX.java)

## Samples

None recorded yet.

## Original software

- [Brian Lara International Cricket 2005, demo](https://archive.org/details/BrianLaraInternationalCricket2005), Swordfish Studios and Codemasters, 2005, for Windows. Whether its textures are like those of the PlayStation 2 was not checked

It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**Short header**, 16 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 2 | 5 |
| 6 | 2 | number of sizes |
| 8 | 8 | not known |

**Long header**, 112 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 16 | starts with `PS2` |
| 16 | 4 | a number; the remarks in the reader connect it with the player's role |
| 20 | 64 | file name |
| 84 | 4 | width |
| 88 | 4 | height |
| 92 | 4 | number of sizes |
| 96 | 4 | 5 |
| 100 | 12 | 0 |

If the width at offset 84 is 0, the true one is 92 bytes further on, and if that is 0 too, another 96 bytes further. The fields after it move along, and 4 more bytes of 0 follow the header.

Then come the pictures of all sizes, one byte per pixel, the largest first. Each has half the width and height of the one before. The palette is last: 256 colours of red, green, blue and opacity. In each group of 32 colours, 8 to 15 and 16 to 23 have changed places, and the pixels are in the order of the PlayStation 2's graphics memory. The opacity has to be doubled; with the long header the reader leaves it out.

## Open questions and notes

- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Brian_Lara_International_Cricket_2005>
- [`Viewer_BAG_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BAG_TEX.java)
