---
id: made-man-wim
name: "Made Man WIM texture"
also_known_as: []
kinds: ["raster", "texture"]
extensions: ["wim"]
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

# Made Man WIM texture

Textures of the game Made Man, kept in its `.mfs` archives. It isn't the WIM format in which Windows keeps disk images.

## How to recognise it

The file starts with `WIMG`, and its own length follows.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_MFS_WIM_WIMG.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_MFS_WIM_WIMG.java): the header and the list of widths
- [XeNTaX wiki backup, page "Made Man WIM"](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/XentaxWiki-20230130220202.xml): the same layout and the rule for the width

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): explains the DXT blocks

## Technical specification

Numbers have the low byte first. Width and height aren't at offsets that can be divided by 4.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `WIMG` |
| 4 | 4 | length of the file |
| 8 | 4 | 1 |
| 12 | 4 | short name of up to 4 letters |
| 16 | 4 | not known, 24 |
| 20 | 4 | 0 |
| 24 | 1 | not known, 138 or 10 |
| 25 | 1 | 1 = the width must be corrected |
| 26 | 4 | width |
| 30 | 2 | 0 |
| 32 | 4 | height |
| 36 | 6 | 0 |
| 42 | 2 | number of levels minus one |
| 44 | 4 | `1TXD`, `3TXD` or `5TXD`: DXT1, DXT3 or DXT5 written backwards |
| 48 | | pixels |

With any other value at offset 44 the pixels have 4 bytes: blue, green, red and opacity.

**Corrected width.** If the byte at 25 is 1, the rows are longer than the width says. The real width is the next power of two minus 2: a width of 44 stands for 62. Widths that are 32, 64, 128, 256 or 512 stay as they are.

## Open questions and notes

- A search of public code found no other reader. The wiki page and the reader agree in every detail and are probably from the same person.
- The wiki speaks of "a multiple of 2" but its example shows that a power of two is meant.
- The reader takes 30 for every width under 32, also under 16.

## Sources

- Date: no source
- [Game Extractor, `Viewer_MFS_WIM_WIMG.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_MFS_WIM_WIMG.java)
- [XeNTaX wiki backup, page "Made Man WIM"](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/XentaxWiki-20230130220202.xml)
