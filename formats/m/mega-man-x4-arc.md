---
id: mega-man-x4-arc
name: "Mega Man X4 ARC graphics"
also_known_as: ["Rockman X4 ARC"]
kinds: ["game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["arc"]
mime_types: []
platforms: ["PlayStation", "Windows"]
developers: ["Capcom"]
first_released: "<=1997"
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

# Mega Man X4 ARC graphics

Archives of the game Mega Man X4, called Rockman X4 in Japan. Parts of one kind hold graphics with 8 bits per pixel, 128 pixels wide.

## How to recognise it

There is no signature. The first part starts at offset 2,048.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the files and shows the graphics in grey or with a palette that the user picks |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_ARC_12_ARCTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ARC_12_ARCTEX.java) and [`Plugin_ARC_12`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_ARC_12.java)

## Samples

None recorded yet.

## Original software

- [Mega Man X4](https://archive.org/details/psx_megamnx4), PlayStation
- [Mega Man X4](https://archive.org/details/megamanx4europe), PlayStation, Europe
- [Mega Man X4, prototype](https://archive.org/details/MegaManX4Apr291997prototype), 29 April 1997
- [Rockman X4](https://archive.org/details/Rockman_X4_Media_Kite_Japan), Windows, Japan

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The number of parts and the length of the archive come first, 4 bytes each. Then come 8 bytes for each part:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | not known, two separate bytes |
| 2 | 2 | kind of part: 0, 1 or 2; 1 is graphics |
| 4 | 4 | length |

The parts start at 2,048, in the order of the list. Each is filled up to a multiple of 2,048 bytes.

Graphics have no header: one byte for each pixel, rows of 128 pixels. The height is the length divided by 128.

## Open questions and notes

- The reader doesn't know which palette belongs to the graphics.
- The width of 128 bytes may only be the width of a page in the graphics memory of the PlayStation, and the pixels may have 4 bits in some parts. This is a guess and not from the reader.
- This rests on one reader.

## Sources

- Maker: [Wikipedia: Mega Man X4](https://en.wikipedia.org/wiki/Mega_Man_X4)
- Date: <https://en.wikipedia.org/wiki/Mega_Man_X4>
- [`Viewer_ARC_12_ARCTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ARC_12_ARCTEX.java)
- [`Plugin_ARC_12`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_ARC_12.java)
