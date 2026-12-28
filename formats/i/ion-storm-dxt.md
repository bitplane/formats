---
id: ion-storm-dxt
name: "Thief: Deadly Shadows DXT texture"
also_known_as: ["Deus Ex: Invisible War DXT"]
kinds: ["texture"]
extensions: ["dxt"]
mime_types: []
platforms: ["Windows"]
developers: ["Ion Storm"]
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
needs: ["date", "specification"]
---

# Thief: Deadly Shadows DXT texture

Textures of the games Deus Ex: Invisible War and Thief: Deadly Shadows, in archives with the endings `.ibd` and `.ibt`: a header of 64 bytes and DXT blocks.

## How to recognise it

The first byte is 1, and `DXT` follows.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the archives and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_IBT_DXT_DXT`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_IBT_DXT_DXT.java) and [`Plugin_IBT`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_IBT.java) and [`Plugin_IBD`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_IBD.java)

## Samples

- [Demo of Deus Ex: Invisible War](https://archive.org/details/DeusExInvisibleWarDemo): `DeusEx.zip` holds the archive `setup.ibt`. What is in it wasn't checked

## Original software

- [Deus Ex: Invisible War, demo](https://archive.org/details/DeusExInvisibleWarDemo), December 2003, for Windows
- [Thief: Deadly Shadows, demo](https://archive.org/details/Thief3DeadlyShadows_201404), 2004, for Windows
- [Deus Ex: Invisible War](https://archive.org/details/Nova_DeusExInvisibleWarUSA), for Windows; two discs

None of them was opened for this page.

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | 1, the version |
| 1 | 4 | `DXT1`, `DXT3` or `DXT5` |
| 5 | 1 | length n of what follows |
| 6 | n | not known |
| 6 + n | 4 | width, the high byte first |
| | 4 | height, the high byte first |
| 64 | | the blocks |

## Open questions and notes

- The reader isn't sure of the place of the width. If it finds zeroes or sizes that are too large, it tries again with other bytes.
- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Deus_Ex:_Invisible_War>
- [`Viewer_IBT_DXT_DXT`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_IBT_DXT_DXT.java)
- [`Plugin_IBT`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_IBT.java)
- [`Plugin_IBD`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_IBD.java)
