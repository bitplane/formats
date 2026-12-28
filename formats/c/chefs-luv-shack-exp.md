---
id: chefs-luv-shack-exp
name: "Chef's Luv Shack EXP textures"
also_known_as: []
kinds: ["texture"]
extensions: ["exp"]
mime_types: []
platforms: ["Windows"]
developers: ["Acclaim"]
first_released: "<=1999"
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

# Chef's Luv Shack EXP textures

Pictures with 256 colours from the game South Park: Chef's Luv Shack. One file holds many, each with a palette of its own.

## How to recognise it

The first number is 84, the length of the header.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the files and shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_EXP_EXPTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_EXP_EXPTEX.java) and [`Plugin_EXP`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_EXP.java)

## Samples

- [South Park: Chef's Luv Shack](https://archive.org/details/LUVSHACK): `Disk1/data/scred/Pc/Acclaim1/pc_high.exp` and `pc_low.exp` of 5 October 1999 in `LUVSHACK.ISO` (not opened)

## Original software

- [South Park: Chef's Luv Shack](https://archive.org/details/LUVSHACK), Acclaim, 1999, the CD, for Windows

It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 84 |
| 4 | 4 | length of the list; 28 bytes for each picture |
| 8 | 56 | not known |
| 64 | 4 | place of the pictures |
| 68 | 4 | length of the pictures, about |
| 72 | 4 | place of the end part, about |
| 76 | 8 | not known |
| 84 | 8 | 0 |

The list starts at offset 92. Each entry has 28 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | bits per pixel; the reader knows only 8 |
| 2 | 2 | width |
| 4 | 2 | height |
| 6 | 6 | not known |
| 12 | 4 | place of the pixels, counted from the place of the pictures |
| 16 | 4 | length of the pixels without the palette |
| 20 | 8 | 0 |

The pixels have one byte each. They are filled up to a multiple of 8 bytes, and then come 256 colours of blue, green, red and opacity.

## Open questions and notes

- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/South_Park:_Chef%27s_Luv_Shack>
- [`Viewer_EXP_EXPTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_EXP_EXPTEX.java)
- [`Plugin_EXP`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_EXP.java)
