---
id: shantae-pirates-curse-image
name: "Shantae and the Pirate's Curse image"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["image"]
mime_types: []
platforms: ["Windows"]
developers: ["WayForward"]
first_released: "<=2014"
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

# Shantae and the Pirate's Curse image

Pictures of the game Shantae and the Pirate's Curse in the version for the PC, several in one file, without packing.

## How to recognise it

The first four bytes are E2 B7 8B 21 (hexadecimal).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the files and shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_IMAGE_IMAGETEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_IMAGE_IMAGETEX.java) and [`Plugin_IMAGE`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_IMAGE.java)

## Samples

None recorded yet.

## Original software

- [Shantae and the Pirate's Curse](https://store.steampowered.com/app/345820), Windows, 23 April 2015: sold at Steam; no demo is offered there

## Related formats

None known.

## Technical specification

Numbers have the low byte first. All parts start at a multiple of 64 bytes.

| Part | Contents |
|---|---|
| Header | E2 B7 8B 21, 12 more bytes, and at 16 the place of the first part (4 bytes), usually 64 |
| First part | A6 BA 5E AE, 12 more bytes, the number of pictures at 16, the number of blocks at 28, and at 32 the place of the list of blocks, counted from the start of this part |
| List of blocks | 32 bytes for each |
| List of pictures | 3A DB 23 AF, 12 more bytes, then 16 bytes for each picture |

**Picture in the list:** the width (2 bytes), the height (2), an unknown number (4), the place of the pixels, counted from the start of this list (4), and 0 (4). Entries without a size are skipped.

A pixel has red, green, blue and opacity, one byte each.

## Open questions and notes

- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Shantae_and_the_Pirate%27s_Curse>
- [`Viewer_IMAGE_IMAGETEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_IMAGE_IMAGETEX.java)
- [`Plugin_IMAGE`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_IMAGE.java)
