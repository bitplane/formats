---
id: rites-of-war-s16
name: "Rites of War picture bank (.s16)"
also_known_as: ["S16"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["s16"]
mime_types: []
platforms: ["Windows"]
developers: ["DreamForge Intertainment"]
first_released: "<=1999"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "specification"]
---

# Rites of War picture bank (.s16)

Banks of pictures of the strategy game Warhammer 40,000: Rites of War (1999), which DreamForge made for SSI. The pictures have 16-bit colours. Some are plain; the others are packed in a way that isn't known.

## How to recognise it

There is no signature. The file starts with the number of pictures, and a list with 32 bytes for each picture follows.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures that aren't packed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Plugin_S16.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_S16.java): the list
- [Game Extractor, `Viewer_S16_S16IMAGE.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_S16_S16IMAGE.java): the pixels

## Samples

None recorded yet.

## Original software

- [Warhammer 40,000: Rites of War, demo](https://archive.org/details/RITES) (Strategic Simulations, June 1999, Windows)
- [Test version of 5 June 1999](https://archive.org/details/Warhammer40000RitesofWar19990605)
- [Test version of 8 June 1999](https://archive.org/details/Warhammer40000RitesofWarDemo19990608): demo
- [Test version of 6 July 1999](https://archive.org/details/Warhammer40000RitesofWar19990706)
- [Warhammer 40,000: Rites of War](https://archive.org/details/warhammer-40-000-rites-of-war) (Windows): the whole game

## Related formats

None known.

## Technical specification

Numbers are 4 bytes long, with the low byte first. The file starts with the number of pictures. An entry of the list:

| Offset | Meaning |
|---|---|
| 0 | width |
| 4 | height |
| 8 | 8 bytes of 0 |
| 16 | place of the pixels, from the end of the list |
| 20 | length of the pixels |
| 24 | 0 = plain, 1 = packed |
| 28 | meaning not known |

A plain picture has a 16-bit number for each pixel: red in the highest 5 bits, green in 6, blue in the lowest 5. The top row comes first.

## Open questions and notes

- The packing isn't known. The author of Game Extractor writes that he doesn't know it yet.
- A search of public code found no other reader.

## Sources

- <https://en.wikipedia.org/wiki/Warhammer_40,000:_Rites_of_War>
- [Game Extractor, `Plugin_S16.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_S16.java)
- [Game Extractor, `Viewer_S16_S16IMAGE.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_S16_S16IMAGE.java)
