---
id: scrabble-2-gra
name: "Scrabble 2 GRA1 and GRA2 pictures"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["gra1", "gra2"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# Scrabble 2 GRA1 and GRA2 pictures

Pictures of the PC game Scrabble 2. There are two forms, each with a short header and pixels without packing. Pictures with a palette take their colours from a separate file with the ending `.pal1`.

## How to recognise it

The file starts with `1ARG` or `2ARG`, which is `GRA1` or `GRA2` read from the end.

## Versions and variants

- `1ARG`: always 24 bits for each pixel
- `2ARG`: 8, 16 or 24 bits for each pixel

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows both forms |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_GRA_GRA2_2ARG.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_GRA_GRA2_2ARG.java): the whole layout

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. Rows go from top to bottom, and nothing is packed.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `1ARG` or `2ARG` |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 32 | `1ARG`: meaning not known |
| 40 | | pixels |

In a `2ARG` file the 32 bytes in the middle have this meaning:

| Offset | Size | Meaning |
|---|---|---|
| 8 | 4 | 0 |
| 12 | 12 | meaning not known |
| 24 | 4 | kind: 255 = 24 bits; 31 was seen with 16 bits |
| 28 | 8 | 0 |
| 36 | 4 | number of the palette file in the archive, or −1 for none |

- **Palette number set:** one byte for each pixel. The palette file has 256 colours of 4 bytes: blue, green, red and one more byte.
- **No palette, kind 255,** or a file length of exactly width × height × 3 + 40: red, green and blue, one byte each. `1ARG` files always have this.
- **No palette, any other kind:** 16 bits: blue in bits 0–4, green in bits 5–9, red in bits 10–14 and opacity in bit 15.

## Open questions and notes

- A search of public code found no other reader.
- The palette number counts all files of the archive, not only the palettes. If that file isn't a palette, Game Extractor takes the first one it finds.

## Sources

- Date: no source
- [Game Extractor, `Viewer_GRA_GRA2_2ARG.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_GRA_GRA2_2ARG.java)
