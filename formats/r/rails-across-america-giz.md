---
id: rails-across-america-giz
name: "Rails Across America GIZ pictures"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["giz"]
mime_types: []
platforms: ["Windows"]
developers: ["Flying Lab Software"]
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
needs: ["date", "samples", "specification"]
---

# Rails Across America GIZ pictures

Pictures in the archives of the game Rails Across America: plain ones, [JPEG](../j/jpeg.md) files and frames of animations.

## How to recognise it

There is no signature. The archive starts with the number 103.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the archives and shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_GIZ_GIZTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_GIZ_GIZTEX.java) and [`Plugin_GIZ`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_GIZ.java)

## Samples

None recorded yet.

## Original software

- [Rails Across America Demo](https://archive.org/details/railsinstall) (Windows, 2001)
- [Rails Across America](https://archive.org/details/Nova_RailsAcrossAmerica_USA)

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, the low byte first.

**Archive.** The first 172 bytes aren't known. Then come the names: the number at 172, plus 1, is their length with this number. After 51 unknown bytes come the number of pictures and an unknown number. Then come 92 bytes for each picture: 4 unknown bytes, the place (4), a zero, and the name of the source file (83 bytes, filled up with the byte CD).

**Picture.** The first byte is the kind:

| Kind | What follows |
|---|---|
| 0 | a picture as below |
| 1 | a JPEG file |
| 2 | 24 unknown bytes, then a picture as below. This is a frame of an animation |

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | width |
| 4 | 4 | height |
| 8 | 4 | length of the pixels |
| 12 | 4 | bits per pixel, 8 or 24 |
| 16 | | the pixels |

The bottom row comes first. Each row is filled up to a multiple of 4 bytes, as in a Windows bitmap. With 24 bits the order is blue, green, red. The reader has no palette for 8 bits.

In the JPEG files red and blue have changed places, and the bottom row comes first, too. An ordinary viewer shows them upside down and with wrong colours.

## Open questions and notes

- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Rails_Across_America>
- [`Viewer_GIZ_GIZTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_GIZ_GIZTEX.java)
- [`Plugin_GIZ`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_GIZ.java)
