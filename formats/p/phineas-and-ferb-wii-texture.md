---
id: phineas-and-ferb-wii-texture
name: "Phineas and Ferb: Quest for Cool Stuff Wii texture"
also_known_as: []
kinds: ["texture"]
extensions: ["wii"]
mime_types: []
platforms: ["Wii"]
developers: ["Behaviour Interactive"]
first_released: "<=2013"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "specification"]
---

# Phineas and Ferb: Quest for Cool Stuff Wii texture

Textures of the Wii game Phineas and Ferb: Quest for Cool Stuff, stored in archives with the ending `.wii`. The pixels are in the forms that Nintendo's own texture files for this console use.

## How to recognise it

A texture starts with 4 bytes AB (hexadecimal), and the byte at 12 is 34. The number at 104 is 192.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the `.wii` archives and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_WII_WIITEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_WII_WIITEX.java) and [`Plugin_WII`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_WII.java)

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org have no copy of the Wii game.

## Related formats

- [Nintendo Wii TPL](../n/nintendo-wii-tpl.md): describes the same kinds of pixels

## Technical specification

Numbers have 4 bytes, the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | AB AB AB AB (hexadecimal) |
| 4 | 8 | not known |
| 12 | 1 | kind of file: 34 picture, 60 text, 99 another file |
| 13 | 3 | perhaps the number of the file |
| 16 | 32 | name, filled up with zeroes |
| 48 | 16 | filling with the byte EF |
| 64 | 32 | name without the ending |
| 96 | 4 | 0 |
| 100 | 4 | number of sizes |
| 104 | 4 | place of the pixels, 192 |
| 108 | 4 | width |
| 112 | 4 | height |
| 116 | 40 | not known |
| 156 | 4 | kind of pixels |
| 160 | 4 | 0 |
| 164 | 28 | filling with the byte EF |
| 192 | | the pixels |

| Kind | Pixels |
|---|---|
| 5 | 16 bits, RGB5A3, in tiles of 4 × 4 pixels |
| 6 | 32 bits, in tiles of 4 × 4 pixels |
| 14 | CMPR, the console's form of DXT1 |

The bottom row of the picture comes first. In RGB5A3 the highest bit of a pixel is 1 for 5 bits each of red, green and blue. If it is 0, 3 bits of opacity and 4 bits for each colour follow.

## Open questions and notes

- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Phineas_and_Ferb:_Quest_for_Cool_Stuff>
- [`Viewer_WII_WIITEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_WII_WIITEX.java)
- [`Plugin_WII`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_WII.java)
