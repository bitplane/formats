---
id: jazz-jackrabbit-2-picture
name: "Jazz Jackrabbit 2 picture"
also_known_as: ["Picture in Data.j2d"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["Windows"]
developers: ["Epic MegaGames"]
first_released: "<=1998"
date_basis: "sourced limit: the year of the game"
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

# Jazz Jackrabbit 2 picture

A still picture with 256 colours from Jazz Jackrabbit 2 (1998). The pictures aren't files by themselves: they are parts of the game's archive `Data.j2d`, with "Picture" in their names.

## How to recognise it

A picture has no signature. The third number, at offset 8, is 8. The archive starts with the letters `PLIB` and the bytes DE AD BA BE.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the archive, and shows, exports and replaces the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Source: Game Extractor's [`Viewer_J2D_PLIB_PICTURE.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_J2D_PLIB_PICTURE.java) (the picture) and [`Plugin_J2D_PLIB.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_J2D_PLIB.java) (the archive); Jazz² Resurrection's [`JJ2Data.cpp`](https://github.com/deathkiller/jazz2-native/blob/38149ab8fd0ed1409358bf8a6ab93d046bdbbc5b/Sources/Jazz2/Compatibility/JJ2Data.cpp) (the archive)

Jazz2Online's encyclopedia has pages for the game's tiles and sprites. Its address for a page on `.j2d` says that the page doesn't exist yet. One web search found no other description.

## Samples

None recorded yet.

## Original software

Jazz Jackrabbit 2 by Epic MegaGames, 1998, for Windows.

## Related formats

- [Jazz Jackrabbit 2 tile set (.j2t)](../j/jazz-jackrabbit-2-tiles.md) and [Jazz Jackrabbit 2 sprites (.j2a)](../j/jazz-jackrabbit-2-sprites.md): other graphics of the game

## Technical specification

Numbers are little-endian and have 4 bytes.

**The picture**, after unpacking:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | width |
| 4 | 4 | height |
| 8 | 4 | bits for each pixel, 8 |
| 12 | 1,024 | palette: 256 colours of red, green, blue and one more byte |
| 1,036 | | pixels, a byte each, row by row |

**The archive**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `PLIB` |
| 4 | 4 | DE AD BA BE |
| 8 | 4 | version |
| 12 | 4 | size of the file |
| 16 | 4 | checksum |
| 20 | 4 | packed size of the directory |
| 24 | 4 | unpacked size of the directory |
| 28 | | the directory, packed with zlib, then the files, each packed with zlib |

An entry of the directory has 52 bytes: name (32), type (4), place of the file counted from the end of the directory (4), checksum (4), packed size (4) and unpacked size (4).

The archive also has three pictures without a header, `Menu.Texture.16x16`, `Menu.Texture.32x32` and `Menu.Texture.128x128`. They have only pixels, a byte each, in the size that the name says.

## Open questions and notes

None recorded yet.

## Sources

- [`Viewer_J2D_PLIB_PICTURE.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_J2D_PLIB_PICTURE.java)
- [`Plugin_J2D_PLIB.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_J2D_PLIB.java)
- [`JJ2Data.cpp`](https://github.com/deathkiller/jazz2-native/blob/38149ab8fd0ed1409358bf8a6ab93d046bdbbc5b/Sources/Jazz2/Compatibility/JJ2Data.cpp)
