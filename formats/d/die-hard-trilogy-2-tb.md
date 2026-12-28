---
id: die-hard-trilogy-2-tb
name: "Die Hard Trilogy 2 TB textures"
also_known_as: []
kinds: ["texture"]
extensions: ["tb"]
mime_types: []
platforms: ["Windows"]
developers: ["n-Space"]
first_released: "<=2000"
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

# Die Hard Trilogy 2 TB textures

Textures and small animations of the game Die Hard Trilogy 2. All pictures are square and have 16-bit pixels.

## How to recognise it

There is no signature. The first number, of 2 bytes, is 1.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the files, shows the textures and animations and replaces them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_TB_TBTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TB_TBTEX.java) and [`Plugin_TB`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_TB.java)

## Samples

None recorded yet.

## Original software

- Perhaps a changed copy: [Die Hard Trilogy 2](https://archive.org/details/die-hard-trilogy-2-pc-game-ri-p) (Windows, 2000). It is called a "rip", which often means that parts were left out.
- Changed copy: [Die Hard Trilogy 2: Viva Las Vegas](https://archive.org/details/1-5_20260513) (Windows, 2000), a Russian and English edition by 7th Wolf Multimedia

No unchanged copy was found. None of them was opened for this page.

## Related formats

- [Die Hard Trilogy 2 DHB picture](../d/die-hard-trilogy-2-dhb.md): single pictures of the same game

## Technical specification

Numbers have the low byte first.

| Size | Meaning |
|---|---|
| 2 | 1 |
| 2 | number of names |
| 12 each | name (8 bytes) and number of its first picture (4) |
| 4 | 10 |
| 4 | number of pictures |
| 4 | 1 |
| 4 | not known |
| 4 | place of the list |
| 4 | length of the list |
| 4 | place of the pixels |

Each entry of the list has 16 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | width and height; 0 means 256 |
| 1 | 1 | not known |
| 2 | 2 | kind: 0 and 1 for a picture, 2 for an animation |
| 4 | 2 | number of sizes or of frames |
| 6 | 2 | not known |
| 8 | 4 | place, counted from the place of the pixels; −1 or CCCCCCCC (hexadecimal) for an empty entry |
| 12 | 4 | not known |

A pixel has 2 bytes, RGB565, the low byte first. In a picture with several sizes the smallest comes first; the list has the width of this one, and each following size is twice as wide and high. The frames of an animation follow one another.

## Open questions and notes

- The reader treats an entry with more than 4 sizes as an animation, whatever its kind is, and corrects other entries when the room up to the next picture doesn't fit. So the list isn't always right, or not fully understood.
- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Die_Hard_Trilogy_2:_Viva_Las_Vegas>
- [`Viewer_TB_TBTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TB_TBTEX.java)
- [`Plugin_TB`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_TB.java)
- Maker: <https://en.wikipedia.org/wiki/Die_Hard_Trilogy_2:_Viva_Las_Vegas>
