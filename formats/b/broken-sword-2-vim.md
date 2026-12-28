---
id: broken-sword-2-vim
name: "Broken Sword 2 VIM picture"
also_known_as: ["VIM"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["vim"]
mime_types: []
platforms: ["Windows"]
developers: ["Revolution Software"]
first_released: "<=2010"
date_basis: "sourced limit: the year of the remastered version for Windows"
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

- [Broken Sword 2](https://archive.org/details/broken-sword-2-linux) (Revolution Software): the game of 1997 and the remastered version. Changed copy: the games for Windows packed in one file to run on Linux, by its description; no unchanged copy was found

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

- Date, as a limit: [Wikipedia](https://en.wikipedia.org/wiki/Broken_Sword_II:_The_Smoking_Mirror), the remastered version for Windows came out in September 2010
- [Game Extractor, `Viewer_VIM_RGBA.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_VIM_RGBA.java)
