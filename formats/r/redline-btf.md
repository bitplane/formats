---
id: redline-btf
name: "Redline BTF texture"
also_known_as: []
kinds: ["texture"]
extensions: ["btf"]
mime_types: []
platforms: ["Windows"]
developers: ["Beyond Games"]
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
needs: ["samples", "documentation"]
---

# Redline BTF texture

Textures of the car game Redline. They have 8 bits per pixel with a palette, 24 bits, or 32 bits with opacity.

## How to recognise it

There is no signature. The first number (2 bytes) is 2, and the number at offset 6 is 8, 24 or 32.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the full-size picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_BGD_BTF.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BGD_BTF.java): the header and the three kinds of pixels

## Samples

None recorded yet.

## Original software

- [Redline, demo](https://archive.org/details/RedlineDemo), Windows, 1999
- [Redline, manual](https://archive.org/details/redline-manual-pc), 1999

## Related formats

None known.

## Technical specification

Numbers have the low byte first and take 2 bytes. The height comes before the width.

| Offset | Meaning |
|---|---|
| 0 | 2, meaning not known |
| 2 | height |
| 4 | width |
| 6 | bits per pixel: 8, 24 or 32 |
| 8 | number of colours in the palette, 0 if there is none |
| 10 | number of sizes; 0 also means one |

For 8 bits the palette follows at offset 12, 3 bytes for each colour: blue, green, red. Then come the pixels, with the full picture first. Nothing is packed.

- **8 bits:** a colour number for each pixel
- **24 bits:** blue, green, red
- **32 bits:** opacity, red, green, blue

The bottom row comes first.

## Open questions and notes

- The reader stops after the first size; that the smaller ones follow it is taken from their number in the header.
- A search of public code found no other reader. A project that rebuilds the game, redline_decomp, had no code for these files in the parts that were looked at.

## Sources

- Date, maker: [Wikipedia: Redline](https://en.wikipedia.org/wiki/Redline_%281999_video_game%29)
- [Game Extractor, `Viewer_BGD_BTF.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BGD_BTF.java)
