---
id: scooby-doo-first-frights-hnk
name: "Scooby-Doo! First Frights HNK textures"
also_known_as: ["RenderTextureSet"]
kinds: ["texture"]
extensions: ["hnk"]
mime_types: []
platforms: ["Windows"]
developers: ["Torus Games"]
first_released: "<=2009"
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

# Scooby-Doo! First Frights HNK textures

Textures in the archives of the game Scooby-Doo! First Frights. Each entry of an archive names its kind in letters, and textures are of the kind `RenderTextureSet`.

## How to recognise it

The archive starts with the number 592. The first entry is at offset 600, and the name of its kind at 618.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the archives and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_HNK_RENDERTEXTURESET`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_HNK_RENDERTEXTURESET.java) and [`Plugin_HNK`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_HNK.java)

## Samples

None recorded yet.

## Original software

- [Scooby-Doo! First Frights, demo](https://archive.org/details/sdff-demo) (2009, Windows)
- [Scooby-Doo! First Frights](https://archive.org/details/scooby-doo.-first.-frights) (Windows): the whole game
- [Scooby-Doo! First Frights, another copy](https://archive.org/details/scooby-doo-first-frights)

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**Archive.** After 600 bytes with names of folders come the entries. Each has a header, its data, and 8 bytes at the end: 0 (4 bytes), 114 and 4 (2 bytes each).

| Offset | Size | Meaning |
|---|---|---|
| 0 | 14 | not known |
| 14 | 2 | length of the kind, with its zero |
| 16 | 2 | length of the name, with its zero |
| 18 | | kind and name, each ended by a zero |

**Texture.** After the name:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 56 | not known |
| 56 | 2 | width |
| 58 | 2 | height |
| 60 | 4 | 1 and 6, not known |
| 64 | 4 | `DXT1`, `DXT3` or `DXT5` |
| 68 | 4 | 3, not known |
| 72 | 32 | name, filled up with zeroes |
| 104 | 16 | not known |
| 120 | 4 | length of the blocks |
| 124 | 4 | 87 and 4, not known |
| 128 | | the blocks |

## Open questions and notes

- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Scooby-Doo!_First_Frights>
- [`Viewer_HNK_RENDERTEXTURESET`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_HNK_RENDERTEXTURESET.java)
- [`Plugin_HNK`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_HNK.java)
