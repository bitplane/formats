---
id: star-stable-pte
name: "Star Stable Online PTE textures"
also_known_as: []
kinds: ["raster", "texture"]
extensions: ["pte"]
mime_types: []
platforms: ["Windows"]
developers: ["Star Stable Entertainment"]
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

# Star Stable Online PTE textures

Textures of the game Star Stable Online. A header with two names is followed by a texture packed with [Crunch](../c/crn-crunch.md).

## How to recognise it

There is no signature. The number at offset 4 is 10, and a name with its length in front follows at offset 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_CSA_PTE.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_CSA_PTE.java): the whole layout

## Samples

None recorded yet.

## Original software

- [Star Stable Online](https://www.starstable.com/): the maker's site, where the game of today is offered. Whether it still uses this layout was not checked

## Related formats

- [CRN (crunch)](../c/crn-crunch.md): the packing of the pixels

## Technical specification

Numbers have the low byte first. Because of the names, only the first fields have a fixed place:

| Size | Meaning |
|---|---|
| 4 | meaning not known; values such as 26 and 29 |
| 4 | 10, meaning not known |
| 4 | length of the name |
| variable | name of the picture |
| 4 | 0 |
| 4 | length of the next name |
| variable | name of the source file |
| 12 | 8 bytes that may be a check number, then 0 |
| 4 | width; if this is 0, the width is in the next 4 bytes and all that follows is 4 bytes further on |
| 4 | height |
| 4 | `DXT1` or `DXT5` |
| 4 | four bytes: 0, 0, 0, 0 or 0, 1, 1, 1 |
| 2 | 32 and 0, or 32 and 1 |
| 1 | number of sizes (mipmaps) |
| 2 | 4 and 32 |
| 4 | number of bytes that follow |
| rest | the texture as a Crunch file; unpacked, it is DXT1 or DXT5 as named above |

## Open questions and notes

- A search of public code found no other reader.

## Sources

- Date: no source
- [Game Extractor, `Viewer_CSA_PTE.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_CSA_PTE.java)
