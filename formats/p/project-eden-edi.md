---
id: project-eden-edi
name: "Project Eden EDI texture"
also_known_as: []
kinds: ["raster", "texture"]
extensions: ["edi"]
mime_types: []
platforms: ["Windows"]
developers: ["Core Design"]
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

# Project Eden EDI texture

Square 16-bit textures of the game Project Eden.

## How to recognise it

No signature. The first number is 1, the number at offset 12 is 2, and the file is 56 bytes longer than the number at offset 20.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [XeNTaX wiki backup, page "Project Eden EDI"](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/XentaxWiki-20230130220202.xml): a table of the header
- [Game Extractor, `Viewer_EDI.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_EDI.java): the same layout in a reader

## Samples

None recorded yet.

## Original software

- [Project Eden, demo](https://archive.org/details/ProjectEdenDemo), Windows, 2001
- [Project Eden](https://archive.org/details/project-eden-v-1.02-de-2001-windows-95-dx-8), Windows, 2001, version 1.02, German
- [Project Eden](https://archive.org/details/projecteden_202610), Windows, Italy
- [Project Eden](https://archive.org/details/videogame_yghg4), Windows, Spanish
- [Project Eden](https://archive.org/details/project-eden), Windows, 2001, image of the CD; the page also tells of fixes for newer systems
- [Project Eden](https://archive.org/details/project-eden-1xdvd), image of a DVD; the page does not name the platform

## Related formats

None known.

## Technical specification

Numbers have the low byte first, 4 bytes each.

| Offset | Meaning |
|---|---|
| 0 | not known, 1 |
| 4 | not known |
| 8 | width, which is also the height |
| 12 | bytes per pixel, 2 |
| 16 | 0 |
| 20 | length of the pixels |
| 24 | not known |
| 28 | not known, 65 |
| 32 | not known, 16 |
| 36, 40, 44, 48 | masks for red, green, blue and opacity |
| 52 | 0 |
| 56 | pixels |

A pixel has blue in bits 0 to 4, green in 5 to 9, red in 10 to 14 and the opacity in bit 15. The bottom row comes first.

## Open questions and notes

- A search of public code found no other reader. The wiki page has the same words as the reader, so it isn't an independent source.
- The numbers 65 and 16 with four masks after them look like the pixel part of a [DDS](../d/directdraw-surface.md) header (flags, bits per pixel, masks). That is our comparison.

## Sources

- Date, maker: [Wikipedia: Project Eden](https://en.wikipedia.org/wiki/Project_Eden_%28video_game%29)
- [XeNTaX wiki backup, page "Project Eden EDI"](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/XentaxWiki-20230130220202.xml)
- [Game Extractor, `Viewer_EDI.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_EDI.java)
