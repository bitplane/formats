---
id: screamer-4x4-texture
name: "Screamer 4x4 texture (.32)"
also_known_as: []
kinds: ["raster", "texture"]
extensions: ["32", "32a"]
mime_types: []
platforms: ["Windows"]
developers: ["Milestone"]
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

# Screamer 4x4 texture (.32)

Textures of the racing game Screamer 4x4 for Windows, which Milestone released in 2000. The files have no header: every one is a picture of 256 × 256 pixels with 32 bits per pixel.

## How to recognise it

There is no signature. The only signs are the ending and the length of exactly 262,144 bytes.

## Versions and variants

There are two endings, `.32` and `.32a`. The reader treats both alike and doesn't say what the difference is.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows files with these endings and this length |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_COD_UNIQUE_32.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_COD_UNIQUE_32.java): the length, the size and the order of the colours

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 262,144 | 256 rows of 256 pixels, each red, green, blue, opacity |

The top row comes first. Nothing is packed.

## Open questions and notes

- A search of public code found no other reader.
- The reader calls the game "Screamr 4x4".

## Sources

- Date: no source
- <https://en.wikipedia.org/wiki/Screamer_Rally>
- [Game Extractor, `Viewer_COD_UNIQUE_32.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_COD_UNIQUE_32.java)
