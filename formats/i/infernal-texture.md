---
id: infernal-texture
name: "Infernal texture"
also_known_as: ["S3TC"]
kinds: ["texture"]
extensions: ["texture", "pak"]
mime_types: []
platforms: ["Windows"]
developers: ["Metropolis Software"]
first_released: "<=2007"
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

# Infernal texture

Textures of the game Infernal. Single ones have a header with the kind of blocks. Others lie together in a `.pak` file that has the sizes in a list.

## How to recognise it

A single texture starts with `S3TC` and then `DXT1`, `DXT3` or `DXT5`. A `.pak` file has no signature; its first number is 3.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the `.zap` archives and `.pak` files of the game and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_ZAP_2_TEXTURE_S3TC`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ZAP_2_TEXTURE_S3TC.java) and [`Viewer_PAK_90_PAKTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAK_90_PAKTEX.java) and [`Plugin_PAK_90`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_PAK_90.java)

## Samples

- `game/compressed textures.zap` (774,263,339 bytes) in the [copy of the game](https://archive.org/details/infernalpc). The archive was not opened

## Original software

- [Infernal](https://archive.org/details/infernalpc), Windows, 2007, an installed copy

It was not opened for this page.

## Related formats

- [Gorky 17 SPR sprites](../g/gorky-17-spr.md): pictures of an older game by the same company

## Technical specification

Numbers are 4 bytes long, with the low byte first.

**Single texture:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `S3TC` |
| 4 | 4 | kind of blocks |
| 8 | 4 | width |
| 12 | 4 | height |
| 16 | 4 | length of the pixels |
| 20 | 4 | 24 |
| 24 | 9 | 0 |
| 33 | | the blocks; the bottom row comes first |

**PAK file.** The number 3, the number of textures, and 29 bytes for each of them:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | not known |
| 4 | 4, 4 | −1 |
| 12 | 4 | width |
| 16 | 4 | height |
| 20 | 4 | length |
| 24 | 4 | 0 |
| 28 | 1 | kind: 1 for DXT1; the reader knows no other |

The pixels follow in the order of the list, without gaps.

## Open questions and notes

- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Infernal_(video_game)>
- [`Viewer_ZAP_2_TEXTURE_S3TC`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ZAP_2_TEXTURE_S3TC.java)
- [`Viewer_PAK_90_PAKTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAK_90_PAKTEX.java)
- [`Plugin_PAK_90`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_PAK_90.java)
