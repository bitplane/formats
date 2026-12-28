---
id: showdown-wrestling-image
name: "Showdown: Legends of Wrestling 8IMAGE and 16IMAGE"
also_known_as: []
kinds: ["raster", "texture"]
extensions: ["8image", "16image"]
mime_types: []
platforms: ["PlayStation 2"]
developers: ["Acclaim Studios Austin"]
first_released: "<=2004"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# Showdown: Legends of Wrestling 8IMAGE and 16IMAGE

Textures of the PlayStation 2 game Showdown: Legends of Wrestling. The ending tells how many bits a pixel has.

## How to recognise it

There is no signature. The number 256 at offset 8 and 8 or 16 at offset 12 are the best signs.

## Versions and variants

- 8IMAGE: 256 colours with a palette after the pixels
- 16IMAGE: 16-bit colours

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows both forms |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_DR_DR12_8IMAGE.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DR_DR12_8IMAGE.java): the whole layout

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched by title and has no PlayStation 2 disc of the game. There are two versions for the Xbox from before its release: [one of 13 March 2004](https://archive.org/details/ShowdownLegendsofWrestlingMar132004prototype) and [one of 25 May 2004](https://archive.org/details/ShowdownLegendsofWrestlingMay252004prototype). Whether they use the same files is not known.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. Rows go from top to bottom, and nothing is packed.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | width |
| 4 | 4 | height |
| 8 | 4 | number of colours: 256 |
| 12 | 2 | bits for each pixel: 8 or 16 |
| 14 | 2 | 1, meaning not known |
| 16 | 36 | description |
| 52 | 4 | number of bytes of the pixels |
| 56 | 8 | 0 |
| 64 | | pixels |

**8 bits:** one byte for each pixel, then the palette with 4 bytes for each colour: red, green, blue and a byte that Game Extractor ignores. The colours 8–15 and 16–23 of every 32 have changed places.

**16 bits:** red in bits 0–4, green in bits 5–9, blue in bits 10–14. Bit 15 is opacity turned round: 0 means solid.

## Open questions and notes

- A search of public code found no other reader.

## Sources

- [Game Extractor, `Viewer_DR_DR12_8IMAGE.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DR_DR12_8IMAGE.java)
- <https://en.wikipedia.org/wiki/Showdown:_Legends_of_Wrestling>: maker and year
