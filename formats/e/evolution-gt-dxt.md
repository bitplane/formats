---
id: evolution-gt-dxt
name: "Evolution GT DXT texture"
also_known_as: []
kinds: ["texture"]
extensions: ["dxt"]
mime_types: []
platforms: ["Windows"]
developers: ["Milestone"]
first_released: "<=2006"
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

# Evolution GT DXT texture

Textures of the racing game Evolution GT: a header of 16 bytes and the pixels.

## How to recognise it

The file starts with `DXT1`, `DXT5` or the number 21.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the game's archives and shows these pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_PARTIMAGES_DXT_DXT`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PARTIMAGES_DXT_DXT.java)

## Samples

None recorded yet.

## Original software

- [Evolution GT](https://archive.org/details/evolution-gt_202308) (Windows, DVD)
- [Another copy](https://archive.org/details/EvolutionGTISO) (2006)

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | kind of pixels: `DXT1`, `DXT5`, or 21 for 4 bytes per pixel |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 4 | not known |
| 12 | 4 | length of the largest picture |
| 16 | | the pixels, the largest picture first |

## Open questions and notes

- For kind 21 the reader takes the order red, green, blue, opacity. The number is the same as in Direct3D 9, where it means blue first.
- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Evolution_GT>
- [`Viewer_PARTIMAGES_DXT_DXT`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PARTIMAGES_DXT_DXT.java)
- Maker: <https://en.wikipedia.org/wiki/Evolution_GT>
