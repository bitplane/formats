---
id: anomaly-defenders-dds
name: "Anomaly Defenders DDS texture"
also_known_as: []
kinds: ["texture"]
extensions: ["dds"]
mime_types: []
platforms: ["Windows"]
developers: ["11 bit studios"]
first_released: "2014"
date_basis: "sourced: the game came out in May 2014"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "specification"]
---

# Anomaly Defenders DDS texture

Textures of the game Anomaly Defenders. They have the ending `.dds` but a header of their own.

## How to recognise it

The letters `DXT5` or `DXT1` are at offset 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the game's archives and shows these pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_DAT_64_DDS`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_64_DDS.java)

## Samples

None recorded yet.

## Original software

- [Anomaly Defenders on Steam](https://store.steampowered.com/app/294750/), 11 bit studios, 2014

## Related formats

- [Frostpunk texture](../f/frostpunk-texture.md): a similar header with a list of sizes

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | width |
| 4 | 4 | height; −1 if it is the same as the width |
| 8 | 4 | `DXT1` or `DXT5` |
| 12 | 4 | number of sizes of the picture |
| 16 | 8 each | for each size: width and height (2 bytes each), length of the pixels (4) |
| | 56 | 0 |
| | | the pixels |

The largest picture is the last in the list and in the file. The reader finds it by counting its length back from the end of the file.

## Open questions and notes

- This rests on one reader.

## Sources

- Date: [Steam](https://store.steampowered.com/app/294750/)
- [`Viewer_DAT_64_DDS`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_64_DDS.java)
- Developer: [Steam](https://store.steampowered.com/app/294750/)
