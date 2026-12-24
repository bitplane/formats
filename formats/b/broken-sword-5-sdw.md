---
id: broken-sword-5-sdw
name: "Broken Sword 5 SDW shadow"
also_known_as: ["SDW"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["sdw"]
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

# Broken Sword 5 SDW shadow

Shadow masks from the adventure game Broken Sword 5: one picture with 8 bits of grey per pixel, packed with zlib. They are kept in `VT7A` archives.

## How to recognise it

The file starts with `sdw` and a zero byte. The zlib stream starts at offset 16.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the picture in grey |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_VT7A_VT7A_SDW_SDW.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_VT7A_VT7A_SDW_SDW.java): the header and the unpacked data

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Broken Sword 5 STRM animation](../b/broken-sword-5-strm.md): the animations of the same game

## Technical specification

Numbers have 4 bytes, the low byte first.

| Offset | Meaning |
|---|---|
| 0 | `sdw` and a zero byte |
| 4 | 1, the version |
| 8 | packed length |
| 12 | unpacked length |
| 16 | one zlib stream |

The unpacked data:

| Offset | Meaning |
|---|---|
| 0 | 16 bytes, not known |
| 16 | width |
| 20 | height |
| 24 | pixels, one byte each, top row first |

## Open questions and notes

- A search of public code found no other reader of the pictures. One script, [vt7a.py](https://github.com/vs-sr-dev/pc-themepark-doc/blob/c581fb9d36767b0ef318f3937d2f73abe9938d1b/tools/vt7a.py), knows the signature and reads the archive around it; its commits are marked as written with Claude.

## Sources

- Date: no source
- [Game Extractor, `Viewer_VT7A_VT7A_SDW_SDW.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_VT7A_VT7A_SDW_SDW.java)
