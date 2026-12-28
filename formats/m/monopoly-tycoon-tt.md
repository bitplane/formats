---
id: monopoly-tycoon-tt
name: "Monopoly Tycoon TT texture"
also_known_as: []
kinds: ["raster", "texture"]
extensions: ["tt"]
mime_types: []
platforms: ["Windows"]
developers: ["Deep Red Games"]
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
needs: ["samples", "documentation"]
---

# Monopoly Tycoon TT texture

Textures of the game Monopoly Tycoon, plain 32-bit pixels. Inside the game's `.bin` archives the header is 4 bytes longer than elsewhere.

## How to recognise it

No signature. The first number is 1. In the shorter header the width and the height follow it, and the pixels start at offset 56.

## Versions and variants

| | In a `.bin` archive | Elsewhere |
|---|---|---|
| Header | 60 bytes | 56 bytes |
| Rows | bottom row first | top row first |
| Fourth byte of a pixel | opacity | left out by the reader |

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_BIN_26_TT.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIN_26_TT.java): both headers

## Samples

None recorded yet.

## Original software

- [Monopoly Tycoon, demo](https://archive.org/details/monopoly-tycoon-the-times-demo-uk), Windows, given away with The Times
- [Monopoly Tycoon, demo 1.0](https://archive.org/details/kelloggs_monopoly_tycoon), Windows, 2002, given away by Kellogg's
- [Monopoly Tycoon](https://archive.org/details/monopoly_tycoon_pc_cd_es), Windows, 2001, Spanish
- [Monopoly Tycoon](https://archive.org/details/Nova_MonopolyTycoon-Alt3_USA), Windows, USA
- [Monopoly Tycoon 1.2](https://archive.org/details/MonopolyTycoon1.2), the patch of 2001

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset in an archive | Offset elsewhere | Size | Meaning |
|---|---|---|---|
| 0 | 0 | 4 | not known, 1 |
| 4 | | 4 | not known |
| 8 | 4 | 4 | width |
| 12 | 8 | 4 | height |
| 16 | 12 | 12 | not known |
| 28 | 24 | 32 | 0 |
| 60 | 56 | width × height × 4 | pixels: red, green, blue, opacity |

## Open questions and notes

- A search of public code found no other reader.
- The reader tells the two kinds apart only by where the file comes from. It turns the picture from an archive upside down, so there the bottom row seems to come first, and it leaves out the opacity of the other kind.

## Sources

- Date, maker: [Wikipedia: Monopoly Tycoon](https://en.wikipedia.org/wiki/Monopoly_Tycoon)
- [Game Extractor, `Viewer_BIN_26_TT.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIN_26_TT.java)
