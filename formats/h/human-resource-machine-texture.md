---
id: human-resource-machine-texture
name: "Human Resource Machine picture"
also_known_as: []
kinds: ["texture"]
extensions: []
mime_types: []
platforms: ["Windows"]
developers: ["Tomorrow Corporation"]
first_released: "<=2015"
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

# Human Resource Machine picture

Pictures of the puzzle game Human Resource Machine: the same picture in several sizes, with plain 32-bit pixels. The files have no ending in the game.

## How to recognise it

There is no signature. The first number is the number of sizes n, and the second is 4 + 4 × n, the place of the first size.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the game's archives and shows these pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_NoExt_7_NOEXTTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_NoExt_7_NOEXTTEX.java)

## Samples

None recorded yet.

## Original software

- [Human Resource Machine](https://store.steampowered.com/app/375820/) on Steam, 15 October 2015, for Windows, macOS and Linux
- [the same](https://www.gog.com/game/human_resource_machine) at GOG
- [the maker's page of the game](https://tomorrowcorporation.com/humanresourcemachine)

None of them was opened for this page.

## Related formats

- [Little Inferno BGRA picture](../l/little-inferno-bgra.md): a similar layout in an older game of the same company

## Technical specification

Numbers are 4 bytes long, with the low byte first. The number of sizes comes first, then the place of each size. At each place:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | width |
| 4 | 4 | height |
| 8 | 4 | not known; perhaps the kind of pixels |
| 12 | width × height × 4 | red, green, blue, opacity |

The largest size comes first.

## Open questions and notes

- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Human_Resource_Machine>
- [`Viewer_NoExt_7_NOEXTTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_NoExt_7_NOEXTTEX.java)
