---
id: artifex-mundi-stex
name: "Artifex Mundi STEX texture"
also_known_as: []
kinds: ["texture"]
extensions: ["stex"]
mime_types: []
platforms: ["Windows"]
developers: ["Artifex Mundi"]
first_released: "<=2018"
date_basis: "sourced limit: the [version of My Brother Rabbit](https://archive.org/details/my_brother_rabbit_linux-gog-phoenix-games-lab) of September 2018"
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

# Artifex Mundi STEX texture

Textures of the game My Brother Rabbit by Artifex Mundi: DXT5 pixels packed with LZ4 behind a header of 36 bytes.

## How to recognise it

The file starts with `STEX`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the game's archives and shows these pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_CUB_CUB10_STEX_STEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_CUB_CUB10_STEX_STEX.java)

## Samples

None recorded yet.

## Original software

- [My Brother Rabbit](https://archive.org/details/my_brother_rabbit_linux-gog-phoenix-games-lab), 2018, the version for Linux

It was not opened for this page.

## Related formats

None known.

## Technical specification

See the table. Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `STEX` |
| 4 | 4 | not known |
| 8 | 4 | length of the file |
| 12 | 4 | 28, meaning not known |
| 16 | 2 | width |
| 18 | 2 | height |
| 20 | 4 | not known |
| 24 | 4 | `DXT5` |
| 28 | 4 | length of the packed pixels |
| 32 | 4 | length of the unpacked pixels |
| 36 | | one block of LZ4 |

## Open questions and notes

- This rests on one reader.

## Sources

- Date: the [version of My Brother Rabbit](https://archive.org/details/my_brother_rabbit_linux-gog-phoenix-games-lab) of September 2018
- [`Viewer_CUB_CUB10_STEX_STEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_CUB_CUB10_STEX_STEX.java)
