---
id: shadow-hearts-bmt
name: "Shadow Hearts BMT texture"
also_known_as: []
kinds: ["texture"]
extensions: ["bmt", "tex", "bin"]
mime_types: []
platforms: ["PlayStation 2"]
developers: ["Sacnoth", "Nautilus"]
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

# Shadow Hearts BMT texture

Textures of the PlayStation 2 games Shadow Hearts and Shadow Hearts: Covenant, with 4 or 8 bits per pixel. The second game has another header than the first.

## How to recognise it

There is no signature. In the first game, width and height come twice at the start.

## Versions and variants

- **Shadow Hearts:** 20 bytes of header, then the palette, then the pixels.
- **Shadow Hearts: Covenant:** 16 bytes of header, then the pixels, then the palette.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the textures of both games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_PKBARC_BMT`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PKBARC_BMT.java) and [`Viewer_PKB_2_BMT`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PKB_2_BMT.java)

## Samples

None recorded yet.

## Original software

- [Shadow Hearts: Covenant, Director's Cut](https://archive.org/details/shadow-hearts-covenant-directors-cut-playstation2-ntsc-j) (Nautilus, 2005, PlayStation 2): both discs, in Japanese

It was not opened for this page.

An unchanged copy of the first game was not found on archive.org.

## Related formats

None known.

## Technical specification

Numbers have 2 bytes, the low byte first, unless said otherwise.

**Shadow Hearts:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | width and height |
| 4 | 4 | width and height again |
| 8 | 4 | not known |
| 12 | 2 | 1 for 8 bits per pixel, 0 or 2 for 4 bits |
| 14 | 2 | 1, not known |
| 16 | 2 | number of colours; 0 means 256 |
| 18 | 2 | 0 |
| 20 | | palette, then the pixels |

**Shadow Hearts: Covenant:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 2 | not known |
| 6 | 2 | number of colours |
| 8 | 2 | 16, perhaps the kind of pixels |
| 10 | 2 | 0 |
| 12 | 4 | place of the palette |
| 16 | | pixels, then the palette |

In the second game a picture has 4 bits per pixel if it has 16 colours and the palette starts after width × height ÷ 2 pixels. Else it has 8 bits.

A colour has red, green, blue and opacity, one byte each. Full opacity is 128. In 4-bit pixels the low half of a byte is the left one. The palettes have the order that the PlayStation 2 uses: in each group of 32 colours, 8 to 15 and 16 to 23 have changed places. This doesn't go for 4-bit pictures, except those of the kind 0 in the first game.

## Open questions and notes

- For 4-bit pictures of the first game the reader doesn't trust the number of colours and works it out from the length of the file. It counts 16 bytes for the header there, though it has read 20. One of the two must be wrong.
- This rests on one reader.
- The first disc of Covenant has the archives `BTLDATA.PKB`, `COMMON.PKB`, `EFFECT.PKB`, `FIELD.PKB` and `MENU.PKB`. Which of them have the textures was not checked.

## Sources

- Date: <https://en.wikipedia.org/wiki/Shadow_Hearts_%28video_game%29>
- [`Viewer_PKBARC_BMT`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PKBARC_BMT.java)
- [`Viewer_PKB_2_BMT`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PKB_2_BMT.java)
- <https://en.wikipedia.org/wiki/Shadow_Hearts:_Covenant> and <https://en.wikipedia.org/wiki/Shadow_Hearts_(video_game)>: makers
