---
id: screamer-4x4-texture
name: "Screamer 4x4 textures"
also_known_as: []
kinds: ["raster", "texture"]
extensions: ["32", "32a", "tex"]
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
needs: ["date", "samples", "documentation"]
---

# Screamer 4x4 textures

Textures of the racing game Screamer 4x4 for Windows, which Milestone released in 2000. Those with the endings `.32` and `.32a` have no header: every one is a picture of 256 × 256 pixels with 32 bits per pixel. Those with the ending `.tex` have a short header and 16 bits per pixel.

## How to recognise it

There is no signature. The only signs are the ending and the length of exactly 262,144 bytes. In a `.tex` file the number at 16 plus 20 is the length of the file.

## Versions and variants

There are two endings without a header, `.32` and `.32a`. The reader treats both alike and doesn't say what the difference is.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows files with these endings |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_COD_UNIQUE_32.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_COD_UNIQUE_32.java): the length, the size and the order of the colours
- [Game Extractor, `Viewer_COD_UNIQUE_TEX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_COD_UNIQUE_TEX.java): the `.tex` files

## Samples

None recorded yet.

## Original software

- [Screamer 4x4](https://archive.org/details/screamer-4-x-4-december-4-2000-gog_202602) (Milestone, 2000, Windows): the GOG version
- [Screamer 4x4, another copy](https://archive.org/details/screamer-4-x-4): GOG version 2.0.0.6

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 262,144 | 256 rows of 256 pixels, each red, green, blue, opacity |

The top row comes first. Nothing is packed.

**`.tex`.** Numbers have 4 bytes, the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 8 for pixels without opacity, 0 with opacity |
| 4 | 4 | kind of pixels |
| 8 | 4 | 1, 2 or 3; the reader knows only files with 3 |
| 12 | 4 | perhaps the number of sizes, plus 3 |
| 16 | 4 | length of the pixels |
| 20 | | the pixels, 2 bytes each |

| Kind | Pixels |
|---|---|
| 0 | blue in bits 0 to 4, green in 5 to 9, red in 10 to 14 |
| 1 | blue in bits 0 to 4, green in 5 to 10, red in 11 to 15 |
| 2 | brightness, then opacity |

The size isn't in the header. The reader takes the largest square with sides of a power of 2 that fits into the file. The rest is probably the smaller sizes.

## Open questions and notes

- A search of public code found no other reader.
- The reader calls the game "Screamr 4x4".

## Sources

- Date: no source
- <https://en.wikipedia.org/wiki/Screamer_Rally>
- [Game Extractor, `Viewer_COD_UNIQUE_32.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_COD_UNIQUE_32.java)
- [Game Extractor, `Viewer_COD_UNIQUE_TEX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_COD_UNIQUE_TEX.java)
