---
id: the-sting-texp
name: "The Sting! TEXP textures"
also_known_as: ["WRLD", "TXPG"]
kinds: ["texture"]
extensions: ["wld"]
mime_types: []
platforms: ["Windows"]
developers: ["Neo Software"]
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

# The Sting! TEXP textures

Textures in the world files of the game The Sting!. Several small pictures, each with the name of its source file, lie together on one page.

## How to recognise it

The world file starts with `WRLD`, and textures are in its part `TEXP`. A page has 2 as its first number and `TXPG` in front of the pixels.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the `.wld` files and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_WLD_WRLD_TEXP`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_WLD_WRLD_TEXP.java) and [`Plugin_WLD_WRLD`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_WLD_WRLD.java)

## Samples

None recorded yet.

## Original software

- [The Sting!](https://archive.org/details/the-sting_202609), Neo Software, 2001, Windows, English, disc image
- [The Sting!](https://archive.org/details/the-sting-pl), Polish edition, disc image
- [The Sting!](https://archive.org/details/the-sting_202510), French edition

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, the low byte first in a page and the high byte first in the lengths around it.

**World file.** `WRLD` and 0. Then come parts, each with four letters and 0. A part has entries: four letters, the length (high byte first), and the data. Its last one is `END `. In the part `TEXP` the entries are called `PAGE`.

**Page:** 2, the width, the height, 1, and the number of pictures on it. For each picture follow the name of its source file, ended by a zero and filled up to a multiple of 4, and 32 bytes: left, top, right and bottom edge, 8 zero bytes, perhaps the number of colours, and an unknown number. After the last one come `TXPG`, 0, and the pixels of the page.

A pixel has 2 bytes: blue in bits 0 to 4, green in 5 to 9, red in 10 to 14, opacity in 15.

## Open questions and notes

- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Sting!>
- [`Viewer_WLD_WRLD_TEXP`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_WLD_WRLD_TEXP.java)
- [`Plugin_WLD_WRLD`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_WLD_WRLD.java)
