---
id: mall-tycoon-tex
name: "Mall Tycoon TEX texture"
also_known_as: ["_TEX"]
kinds: ["texture"]
extensions: ["tex"]
mime_types: []
platforms: ["Windows"]
developers: ["Holistic Design"]
first_released: "<=2002"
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

# Mall Tycoon TEX texture

Textures of the game Mall Tycoon, with full colour. A file can have several sizes of the picture.

## How to recognise it

The file starts with `_TEX`. The number at 12 is 768 or 1,024.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_MUK_MUKFILE_2_TEX_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_MUK_MUKFILE_2_TEX_TEX.java)

## Samples

None recorded yet.

## Original software

- [Mall Tycoon](https://archive.org/details/mall-tycoon-2002-holistic-take-2-interactive-cd), Windows, 2002, the CD
- [Mall Tycoon](https://archive.org/details/malltycoon_202110), Windows
- [Mall Tycoon](https://archive.org/details/Mall_Tycoon_-_Win98_Eng), Windows, English
- [Mall Tycoon](https://archive.org/details/Mall_Tycoon-DE-trgf), Windows, German

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `_TEX` |
| 4 | 4 | 1, perhaps the version |
| 8 | 4 | 3,329, not known |
| 12 | 2 | 768: red, green, blue; 1,024: red, green, blue, opacity |
| 14 | 2 | width |
| 16 | 2 | height |
| 18 | 1 | number of sizes |
| 19 | 4 | length of the pixels |
| 23 | | the pixels of the first size, one byte for each colour |

## Open questions and notes

- The reader isn't sure which of the numbers at 14 and 16 is the width.
- This rests on one reader.

## Sources

- Maker: [Wikipedia: Mall Tycoon](https://en.wikipedia.org/wiki/Mall_Tycoon)
- Date: <https://en.wikipedia.org/wiki/Mall_Tycoon>
- [`Viewer_MUK_MUKFILE_2_TEX_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_MUK_MUKFILE_2_TEX_TEX.java)
