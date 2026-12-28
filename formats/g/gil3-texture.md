---
id: gil3-texture
name: "GIL3 texture (Utopia City)"
also_known_as: ["GIL3"]
kinds: ["raster", "texture"]
extensions: ["tcgil"]
mime_types: []
platforms: ["Windows"]
developers: ["Parallax Arts Studio"]
first_released: "<=2005"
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

# GIL3 texture (Utopia City)

Textures of the Windows game Utopia City. The pixels are plain 32-bit colours or packed with one of the three DXT methods.

## How to recognise it

The file starts with `GIL3`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the files with the ending `.tcgil` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_TCGIL_GIL3.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TCGIL_GIL3.java): the header and the kinds of pixels

## Samples

None recorded yet.

## Original software

- [Utopia City](https://archive.org/details/utopia-city), Windows, Polish disc
- [Utopia City](https://archive.org/details/utopia-city_202605), Windows
- [Utopia City, manual](https://archive.org/details/utopia-city-user-manual)

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers are 4 bytes long, with the low byte first.

| Offset | Meaning |
|---|---|
| 0 | `GIL3` |
| 4 | 21, meaning not known |
| 8 | 3, probably the version |
| 12 | kind of pixels: `DXT1`, `DXT3`, `DXT5`, or the number 21 or 62 |
| 16 | 1, meaning not known |
| 20 | width |
| 24 | height |
| 28 | number of sizes |
| 32 | 0 |
| 36, 40 | meaning not known |
| 44 | length of each size, 4 bytes for each |
| | pixels, the full size first |

With the kinds 21 and 62 a pixel is red, green, blue and opacity, a byte each. The opacity is turned round: 0 is solid and 255 is clear. The top row comes first.

## Open questions and notes

- A search of public code found no other reader.
- The numbers 21 and 62 are read alike. They look like numbers from Microsoft's list of Direct3D 9 formats, where 21 is A8R8G8B8 and 62 X8L8V8U8, a bump map with a brightness. If so, 21 would have blue first and no turned-round opacity, and the reader would be wrong. No second reader was found to check this.

## Sources

- Date, maker: [Utopia City at archive.org](https://archive.org/details/utopia-city)
- Date: no source
- [Microsoft, D3DFORMAT](https://learn.microsoft.com/en-us/windows/win32/direct3d9/d3dformat)
- [Game Extractor, `Viewer_TCGIL_GIL3.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TCGIL_GIL3.java)
