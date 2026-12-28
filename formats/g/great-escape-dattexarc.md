---
id: great-escape-dattexarc
name: "The Great Escape PlayStation 2 texture"
also_known_as: ["DATTEXARC"]
kinds: ["texture"]
extensions: ["dat"]
mime_types: []
platforms: ["PlayStation 2"]
developers: ["Pivotal Games"]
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
needs: ["date", "samples", "specification"]
---

# The Great Escape PlayStation 2 texture

Textures of the PlayStation 2 version of the game The Great Escape, with 4 or 8 bits per pixel. An archive has one after the other, without a list.

## How to recognise it

There is no signature. The number at 8 is 4 or 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the archives and shows the largest size |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_DATTEXARC_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DATTEXARC_TEX.java) and [`Plugin_DATTEXARC`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_DATTEXARC.java)

## Samples

None recorded yet.

## Original software

- [The Great Escape, Europe](https://archive.org/details/the-great-escape-ps-2-pal): for the PlayStation 2, RAR file (1,895,351,933 bytes)

The files are not visible in the file lists.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | not known |
| 8 | 4 | bits per pixel, 4 or 8 |
| 12 | 4 | width |
| 16 | 4 | height |
| 20 | 2 | 1, not known |
| 22 | 2 | number of smaller sizes |
| 24 | 12 | not known |
| 36 | 64 or 1,024 | palette of 16 or 256 colours |
| | | the pixels, the largest size first, then the smaller ones |

A colour has red, green, blue and opacity, one byte each. Full opacity is 128. With 256 colours, 8 to 15 and 16 to 23 have changed places in each group of 32. In 4-bit pixels the low half of a byte is the left one. Each smaller size has half the width and height of the one before.

## Open questions and notes

- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Great_Escape_%282003_video_game%29>
- [`Viewer_DATTEXARC_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DATTEXARC_TEX.java)
- [`Plugin_DATTEXARC`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_DATTEXARC.java)
