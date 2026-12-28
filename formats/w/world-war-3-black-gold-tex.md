---
id: world-war-3-black-gold-tex
name: "World War III: Black Gold TEX texture"
also_known_as: ["Once Upon a Knight TEX"]
kinds: ["texture"]
extensions: ["tex"]
mime_types: []
platforms: ["Windows"]
developers: ["Reality Pump"]
first_released: "<=2001"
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

# World War III: Black Gold TEX texture

Textures of the games World War III: Black Gold and Once Upon a Knight, with full colour. They are in the `.wd` archives of the games.

## How to recognise it

The file starts with `TEX` and a zero.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the textures of both games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_WD_TEX_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_WD_TEX_TEX.java)

## Samples

None recorded yet.

## Original software

- [World War III: Black Gold, demo](https://archive.org/details/win-ini-plus-2001-09-slovenian): on the disc of the Slovenian magazine Win.ini 9/2001, as `DemoIgre/WW3Demo.EXE` (137,175,352 bytes)
- [World War III: Black Gold, USA](https://archive.org/details/Nova_WorldWar3BlackGoldUSA): the full game, disc image
- [Once Upon a Knight, USA](https://archive.org/details/once-upon-a-knight-usa): 2003, images of both discs
- [KnightShift, USA](https://archive.org/details/knight-shift-usa): 2006, by the same maker

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `TEX` and a zero |
| 4 | 4 | 2, perhaps the version |
| 8 | 2 | 6, not known |
| 10 | 2 | 768, not known |
| 12 | 4 | not known |
| 16 | 4 | width |
| 20 | 4 | height |
| 24 | 4 | number of sizes; missing if there is only one |
| | | the pixels: red, green, blue, opacity, one byte each |

If the number at 12 is from 1 to 64, another 16 bytes come after it before the width. The number of sizes is missing when the length of the file is just 24 bytes more than the pixels need.

## Open questions and notes

- The reader isn't sure what the 16 extra bytes are; perhaps a second header.
- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/World_War_III:_Black_Gold>
- [`Viewer_WD_TEX_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_WD_TEX_TEX.java)
- Date and maker: <https://en.wikipedia.org/wiki/World_War_III:_Black_Gold>
