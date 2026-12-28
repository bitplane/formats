---
id: alter-ego-eim
name: "Alter Ego EIM texture"
also_known_as: ["EIM"]
kinds: ["raster", "texture"]
extensions: ["eim"]
mime_types: []
platforms: ["Windows"]
developers: ["Future Games"]
first_released: "2010"
date_basis: "sourced: the game came out in February 2010"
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

# Alter Ego EIM texture

A DDS texture with a small header in front of it, from the `.erp` archives of the PC game Alter Ego.

## How to recognise it

The file starts with `EIM` and a space. `DDS ` follows after a short list.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | skips the header and shows the DDS file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_ERP_EIM_EIM.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ERP_EIM_EIM.java): the header

## Samples

None recorded yet.

## Original software

- [Alter Ego](https://archive.org/details/alter-ego), Future Games, 2010, Windows, disc image, English
- [Alter Ego](https://archive.org/details/AlterEgo_NoviyDisk), Windows, disc image, Russian
- [Alter Ego on Steam](https://store.steampowered.com/app/63110/)

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): the file inside

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `EIM ` |
| 4 | 2 | number of entries n, low byte first |
| 6 | 2 | not known |
| 8 | 8 × n | entries, not known |
| 8 + 8 × n | 4 | not known |
| 12 + 8 × n | | a whole DDS file |

## Open questions and notes

- The entries could be parts of the picture, but the source doesn't say so.
- A search of public code found no other reader.

## Sources

- Date: [Wikipedia, "Alter Ego (2010 video game)"](https://en.wikipedia.org/wiki/Alter_Ego_%282010_video_game%29)
- [Game Extractor, `Viewer_ERP_EIM_EIM.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ERP_EIM_EIM.java)
