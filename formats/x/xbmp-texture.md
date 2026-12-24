---
id: xbmp-texture
name: "XBMP texture"
also_known_as: ["XBMP", "ENVMAP"]
kinds: ["raster", "texture"]
extensions: ["xbmp", "envmap"]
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

# XBMP texture

Textures of the PC games Area 51 and The Hobbit, from archives that start with `SFDX`.

## How to recognise it

There is no signature. In files with one level, the first number is the file length less 32.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | has one reader for each of the two games; the one for The Hobbit knows more pixel formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_000_SFDX_XBMP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_000_SFDX_XBMP.java): the header with levels and formats, from The Hobbit
- [Game Extractor, `Viewer_DFS_SFDX_XBMP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DFS_SFDX_XBMP.java): the same header with one format, from Area 51

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, the low byte first.

| Offset | Meaning |
|---|---|
| 0 | length of the pixels |
| 4 | zero |
| 8 | width |
| 12 | height |
| 16 | width or height once more; 256 in Area 51 |
| 20 | 3; the meaning isn't known |
| 24 | number of levels less 1 |
| 28 | pixel format |
| 32 | pixels, or the list of levels |

If there is more than one level, a list starts at 32. Its first number plus 32 is the place of the first level in the file.

| Format | Pixels |
|---|---|
| 3, 4 | 32 bits: blue, green, red, opacity |
| 17 | 24 bits: blue, green, red |
| 73 | DXT1 |
| 75 | 8 bits; the reader shows them as greys |
| 78 | DXT3 |

The top row comes first. In files from Area 51 the opacity can be 0 everywhere. It then has no meaning.

## Open questions and notes

- The reader for Area 51 doesn't look at the format. It always reads 32 bits per pixel from offset 32.
- What else the entries of the level list hold isn't described.
- A search of public code found no other reader.

## Sources

- Date: no source
- [Game Extractor, `Viewer_000_SFDX_XBMP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_000_SFDX_XBMP.java)
- [Game Extractor, `Viewer_DFS_SFDX_XBMP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DFS_SFDX_XBMP.java)
