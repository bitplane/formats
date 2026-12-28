---
id: muppet-treasure-island-spr
name: "Muppet Treasure Island SPR picture"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["spr"]
mime_types: []
platforms: ["Windows"]
developers: ["Activision"]
first_released: "<=1996"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "documentation"]
---

# Muppet Treasure Island SPR picture

Sprites of the game Muppet Treasure Island, plain 8-bit pictures. The palettes are separate files with the ending `.pal`.

## How to recognise it

No signature. The length of the file is 16 more than the number at offset 12.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_Q3_MDM_SPR.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_Q3_MDM_SPR.java): the header, and how it finds a palette

## Samples

None recorded yet.

## Original software

- [Muppet Treasure Island, playable demo](https://archive.org/details/Muppet_interactive_demo), Windows, July 1996
- [Muppet Treasure Island, demo](https://archive.org/details/Muppetstreas), Windows, January 1996
- [Muppet Treasure Island](https://archive.org/details/MuppetTreasureIslandPC), Windows 3.1 and 95, 1996, images of the three CDs; the list of the first shows archives with the ending `.mpz`, no `.spr` by name
- [Muppet Treasure Island](https://archive.org/details/muppet-treasure-island-usa), Classic Mac OS

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 2 | half the width |
| 6 | 2 | half the height |
| 8 | 2 | 0 |
| 10 | 2 | not known, 3 |
| 12 | 4 | length of the pixels |
| 16 | width × height | one byte per pixel, the number of a colour |

A `.pal` file is 256 colours of 3 bytes, red, green and blue. A sprite doesn't say which palette it needs; the reader takes them from the same archive.

## Open questions and notes

- A search of public code found no other reader.

## Sources

- Date, maker: [Wikipedia: Muppet Treasure Island](https://en.wikipedia.org/wiki/Muppet_Treasure_Island_%28video_game%29)
- [Game Extractor, `Viewer_Q3_MDM_SPR.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_Q3_MDM_SPR.java)
