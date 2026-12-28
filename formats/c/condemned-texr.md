---
id: condemned-texr
name: "Condemned and Shadow of Mordor TEXR texture"
also_known_as: []
kinds: ["texture"]
extensions: ["dds"]
mime_types: []
platforms: ["Windows"]
developers: ["Monolith Productions"]
first_released: "<=2006"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification"]
---

# Condemned and Shadow of Mordor TEXR texture

Textures of the Windows versions of the games Condemned: Criminal Origins and Middle-earth: Shadow of Mordor. A few bytes come before the usual [DDS](../d/directdraw-surface.md) file. An ordinary viewer fails because of them.

## How to recognise it

The file starts with `TEXR`. In version 1 `DDS ` is at offset 12.

## Versions and variants

| Version | Game | Ending |
|---|---|---|
| 1 | Condemned | `.dds` |
| 3 | Shadow of Mordor | `.tex` |

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the game's `.arch00` archives and shows the textures; also shows those of Shadow of Mordor |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_ARCH00_LTAR_DDS_TEXR`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ARCH00_LTAR_DDS_TEXR.java)
- [Game Extractor, `Viewer_EMBB_BNDL_TEX_TEXR.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_EMBB_BNDL_TEX_TEXR.java): version 3

## Samples

None recorded yet.

## Original software

- [Condemned: Criminal Origins](https://archive.org/details/condemned-csf), Monolith, build 15848, for Windows

It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**Version 1:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `TEXR` |
| 4 | 4 | 1, the version |
| 8 | 4 | 0 |
| 12 | | a complete DDS file |

**Version 3:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `TEXR` |
| 4 | 4 | 3, the version |
| 8 | 4 | not known, two numbers of 2 bytes |
| 12 | 4 | 1, perhaps the number of pictures |
| 16 | 2 | length of the name |
| 18 | | name |
| | 3 | not known |
| | | a complete DDS file |

## Open questions and notes

- This rests on one reader. That the two games share a format is taken from the first four letters and the version.

## Sources

- Date: <https://en.wikipedia.org/wiki/Condemned:_Criminal_Origins>
- [`Viewer_ARCH00_LTAR_DDS_TEXR`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ARCH00_LTAR_DDS_TEXR.java)
- [Game Extractor, `Viewer_EMBB_BNDL_TEX_TEXR.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_EMBB_BNDL_TEX_TEXR.java)
