---
id: claws-and-feathers-image
name: "Claws and Feathers image"
also_known_as: ["IMAGE"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["image"]
mime_types: []
platforms: ["Windows"]
developers: ["Alawar Entertainment"]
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
needs: ["date", "samples", "documentation"]
---

# Claws and Feathers image

Sheets of sprites from the game Claws and Feathers. All sprites of a sheet have the same size.

## How to recognise it

There is no signature. The first byte is a small number, and the size of one sprite is stored twice, at offsets 1 and 9.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the whole sheet |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_DAN_ASVF_IMAGE.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAN_ASVF_IMAGE.java): the header and the pixels

## Samples

None recorded yet.

## Original software

- [Claws & Feathers](https://store.steampowered.com/app/354310) at Steam (Windows, 2014)
- [Claws and Feathers 2](https://archive.org/details/ab_clawsandfeathers2)
- [Claws & Feathers 3](https://store.steampowered.com/app/715240) at Steam (2020)

None of them was opened for this page. Which of the three games the reader was written for is not said.

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | kind of pixels |
| 1 | 2 | width of a sprite |
| 3 | 2 | height of a sprite |
| 5 | 4 | number of sprites |
| 9 | 2 | width of a sprite again |
| 11 | 2 | height of a sprite again |
| 13 | 2 | width of the sheet |
| 15 | 2 | height of the sheet |
| 17 | 2 | 1 |
| 19 | | pixels, top row first |

Numbers have the low byte first.

| Kind | Pixels |
|---|---|
| 1 | blue, green, red; the reader marks this as a guess |
| 2 | blue, green, red, opacity |
| 4 | 16 bits: RGB565 |
| 7 | 16 bits: ARGB4444, with the opacity in the highest bits |
| 8 | 8 bits of grey |

## Open questions and notes

- A search of public code found no other reader.

## Sources

- Date: <https://store.steampowered.com/app/354310>
- [Game Extractor, `Viewer_DAN_ASVF_IMAGE.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAN_ASVF_IMAGE.java)
