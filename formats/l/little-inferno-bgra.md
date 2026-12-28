---
id: little-inferno-bgra
name: "Little Inferno BGRA picture"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["bgra"]
mime_types: []
platforms: ["Windows"]
developers: ["Tomorrow Corporation"]
first_released: "<=2012"
date_basis: "sourced limit: the release of the game, 19 November 2012"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "documentation"]
---

# Little Inferno BGRA picture

Pictures of the game Little Inferno: plain 32-bit pixels after three numbers. The files have no ending in the game; `bgra` is the name Game Extractor gives them.

## How to recognise it

No signature. The length of the file is 12 more than the width times the height times 4, and the third number is 1.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_NoExt_4_BGRA.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_NoExt_4_BGRA.java): the whole layout

## Samples

None recorded yet.

## Original software

- [Little Inferno](https://store.steampowered.com/app/221260), Windows, at Steam, 2012
- [Little Inferno 1.2](https://archive.org/details/LittleInferno1.2EuSouAndroid), Android
- [Little Inferno 2.0.2](https://archive.org/details/little_inferno_2.0.2_ios_9.0), iOS

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | width |
| 4 | 4 | height |
| 8 | 4 | 1, not explained |
| 12 | width × height × 4 | pixels: blue, green, red, opacity |

## Open questions and notes

- A search of public code found no other reader.

## Sources

- Date, maker: [Little Inferno at Steam](https://store.steampowered.com/app/221260)
- [Game Extractor, `Viewer_NoExt_4_BGRA.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_NoExt_4_BGRA.java)
