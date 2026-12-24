---
id: monopoly-tycoon-tt
name: "Monopoly Tycoon TT texture"
also_known_as: []
kinds: ["raster", "texture"]
extensions: ["tt"]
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

None recorded yet.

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

- Date: no source
- [Game Extractor, `Viewer_BIN_26_TT.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIN_26_TT.java)
