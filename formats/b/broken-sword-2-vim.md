---
id: broken-sword-2-vim
name: "Broken Sword 2 VIM picture"
also_known_as: ["VIM"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["vim"]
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

# Broken Sword 2 VIM picture

Pictures from a new version of the adventure game Broken Sword 2: The Smoking Mirror. A header of 8 bytes comes before one zlib stream.

## How to recognise it

There is no signature. The zlib stream starts at offset 8, and its length is in the 4 bytes before it.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_VIM_RGBA.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_VIM_RGBA.java): the header and both kinds of pixels

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Broken Sword: The Director's Cut graphics](../b/broken-sword-directors-cut-graphics.md): the new version of the first game

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width in the low 15 bits; the top bit chooses the kind of pixels |
| 2 | 2 | height |
| 4 | 4 | packed length |
| 8 | | zlib stream |

Numbers have the low byte first. If the top bit is set, the unpacked pixels are RGB565 with 2 bytes each. Otherwise they have 4 bytes: red, green, blue, opacity. The top row comes first.

## Open questions and notes

- The reader also handles bare 32-bit pixels that it finds inside a larger VIM file.
- A search of public code found no other reader.

## Sources

- Date: no source
- [Game Extractor, `Viewer_VIM_RGBA.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_VIM_RGBA.java)
