---
id: condemned-texr
name: "Condemned TEXR texture"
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
needs: ["date", "samples", "original software", "specification"]
---

# Condemned TEXR texture

Textures of the Windows version of the game Condemned: Criminal Origins. They have the ending `.dds`, but 12 bytes come before the usual [DDS](../d/directdraw-surface.md) file. An ordinary viewer fails because of them.

## How to recognise it

The file starts with `TEXR`, and `DDS ` is at offset 12.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the game's `.arch00` archives and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_ARCH00_LTAR_DDS_TEXR`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ARCH00_LTAR_DDS_TEXR.java)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `TEXR` |
| 4 | 4 | 1, the low byte first |
| 8 | 4 | 0 |
| 12 | | a complete DDS file |

## Open questions and notes

- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Condemned:_Criminal_Origins>
- [`Viewer_ARCH00_LTAR_DDS_TEXR`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ARCH00_LTAR_DDS_TEXR.java)
