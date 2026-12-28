---
id: hero-of-the-kingdom-tpx
name: "Hero of the Kingdom TPX picture"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font", "animation"]
extensions: ["tpx"]
mime_types: []
platforms: ["Windows"]
developers: ["Lonely Troops"]
first_released: "<=2012"
date_basis: "sourced limit: the release of the first game, 20 December 2012"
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

# Hero of the Kingdom TPX picture

Pictures and animations of the games Hero of the Kingdom and Hero of the Kingdom 2. A file is a row of blocks, and each block holds one frame.

## How to recognise it

No signature is known. The first 4 bytes are the length of the first block minus 8, and the next 8 bytes hold the number 1.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures and the frames |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_ARC_ARCV410_TPX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ARC_ARCV410_TPX.java): the files of the first game
- [Game Extractor, `Viewer_TPX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TPX.java): the files of the second game

## Samples

None recorded yet.

## Original software

- [Hero of the Kingdom](https://store.steampowered.com/app/259550), Windows, at Steam
- [Hero of the Kingdom II](https://store.steampowered.com/app/346560), Windows, at Steam
- [Hero of the Kingdom 1.6.15](https://archive.org/details/setup_hero_of_the_kingdom_1.6.15_64bit_80319), Windows, installer of GOG
- [Hero of the Kingdom II 1.3.11](https://archive.org/details/setup_hero_of_the_kingdom_ii_1.3.11_64bit_79502), Windows, installer of GOG
- [Hero of the Kingdom II 1.3.11](https://archive.org/details/hero-of-the-kingdom-ii-linux-gog-phoenix-games-lab), Linux, 2015

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. Each block:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | length of the block, without these first 8 bytes |
| 4 | 8 | 1 |
| 12 | 4 | width |
| 16 | 4 | height |
| 20 | 12 | not explained: 21, 4 and 3,936, or 1,592 as the last number in animations |
| 32 | width × height × 4 | pixels: blue, green, red, opacity |

The next block follows at once. Blocks of less than 32 bytes, or with a size of 0 × 0, hold no picture.

## Open questions and notes

- A search of public code found no other reader.

## Sources

- Date, maker: [Hero of the Kingdom at Steam](https://store.steampowered.com/app/259550)
- [Game Extractor, `Viewer_ARC_ARCV410_TPX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ARC_ARCV410_TPX.java)
- [Game Extractor, `Viewer_TPX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TPX.java)
