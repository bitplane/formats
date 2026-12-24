---
id: farm-mania-bit
name: "Farm Mania BIT picture"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["bit"]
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

# Farm Mania BIT picture

Pictures of the game Farm Mania, kept in its `.pak` archives. They are 32-bit, or 8-bit with a palette and a separate layer for the opacity.

## How to recognise it

The file starts with the letters `BIT`. The width and the height follow at once, 4 bytes each, so they aren't at even offsets.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_PAK_41_BIT_BIT.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAK_41_BIT_BIT.java): the header and both kinds of pixels

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The top row comes first, and nothing is packed.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | `BIT` |
| 3 | 4 | width |
| 7 | 4 | height |
| 11 | 1 | kind of pixels: 0 or 4 |

**Kind 0:** from offset 12, 4 bytes for each pixel: blue, green, red and opacity.

**Kind 4:**

| Offset | Size | Meaning |
|---|---|---|
| 12 | 1 | 0 |
| 13 | 768 | palette: 256 colours of 3 bytes, red, green, blue |
| 781 | width × height | one byte per pixel, the number of a colour |
| after it | 1 | not known, 8 in the files the reader's author saw |
| after it | width × height | one byte per pixel, the opacity |

## Open questions and notes

- A search of public code found no other reader.
- What the other values of the byte at offset 11 mean isn't known.

## Sources

- Date: no source
- [Game Extractor, `Viewer_PAK_41_BIT_BIT.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAK_41_BIT_BIT.java)
