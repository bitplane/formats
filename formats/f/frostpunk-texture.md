---
id: frostpunk-texture
name: "Frostpunk texture"
also_known_as: []
kinds: ["texture"]
extensions: ["dat"]
mime_types: []
platforms: ["Windows"]
developers: ["11 bit studios"]
first_released: "<=2018"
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

# Frostpunk texture

Textures of the game Frostpunk, with a list of all sizes in the header.

## How to recognise it

`DXT5` or `DXT3` is at offset 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the game's `.dat` archives with their `.idx` lists and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_DAT_89_DAT89TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_89_DAT89TEX.java) and [`Plugin_DAT_89`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_DAT_89.java)

## Samples

None recorded yet.

## Original software

- [Frostpunk on Steam](https://store.steampowered.com/app/323190/): 24 April 2018, sold for Windows

## Related formats

- [Anomaly Defenders DDS texture](../a/anomaly-defenders-dds.md): textures of an older game by the same company

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | width |
| 4 | 4 | height |
| 8 | 4 | kind of pixels: `DXT5`, `DXT3`, or 21 for red, green, blue and opacity |
| 12 | 4 | number of sizes |
| 16 | 8 each | for each size: width and height (2 bytes each), length of the pixels (4) |
| | | more data that isn't known |
| | | the pixels |

The largest picture is the last in the list and in the file. The reader finds it by counting its length back from the end.

## Open questions and notes

- The remarks in the reader also name the kinds 28 and 111; it has nothing for them.
- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Frostpunk>
- [`Viewer_DAT_89_DAT89TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_89_DAT89TEX.java)
- [`Plugin_DAT_89`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_DAT_89.java)
