---
id: ultimate-race-pro-image
name: "Ultimate Race Pro picture (BANKFILE)"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["bf"]
mime_types: []
platforms: ["Windows"]
developers: ["Kalisto Entertainment"]
first_released: "<=1998"
date_basis: "sourced limit: the dates of the .bf files of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
---

# Ultimate Race Pro picture (BANKFILE)

Pictures of the racing game Ultimate Race Pro for Windows (1998) by Kalisto Entertainment. They have 16-bit colours and no packing. They lie in the game's `.bf` archives, and one entry can hold several pictures one after another.

## How to recognise it

The picture has no signature. The archive around it starts with `BANKFILE`. In the picture, the width and the height are stored twice, at offsets 100 and 108.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the archives and shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_BF_BANKFILEV113_IMAGE.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BF_BANKFILEV113_IMAGE.java): the header and the pixels
- [Game Extractor, `Plugin_BF_BANKFILEV113.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_BF_BANKFILEV113.java): the archive

## Samples

- [Ultimate Race Pro](https://archive.org/details/UltimateRacePro): `.BF` archives in the folder `BNK`, such as [`CAREDI.BF`](https://archive.org/download/UltimateRacePro/Ultimate%20Race.zip/Ultimate%20Race%2FULTIM%40TE%20RACE%20PRO%2FBNK%2FCAREDI.BF) (1,019,531 bytes) and `TRCK001.BF` (1,349,170)

## Original software

- [Ultimate Race Pro](https://archive.org/details/UltimateRacePro), Kalisto Entertainment, Windows
- [Ultimate Race Pro](https://archive.org/details/ultimateracepro.7z), MicroProse, 1998, Windows, version in several languages

## Related formats

None known.

## Technical specification

Numbers have the low byte first. Each picture has a header of 160 bytes and its pixels, and the next picture follows at once, up to the end of the entry.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 100 | name or description of the picture and unknown numbers |
| 100 | 4 | width |
| 104 | 4 | height |
| 108 | 4 | width again |
| 112 | 4 | height again |
| 116 | 44 | mostly 0; two numbers with unknown meaning |
| 160 | width × height × 2 | pixels |

A pixel is a 16-bit number: red in the highest 5 bits, green in 6, blue in the lowest 5. The top row comes first.

## Open questions and notes

- The parts that the reader names for the first 100 bytes add up to 104 (4, 12, 4, 64 for the text, 4, 8, 2, 2, 4), so the exact place of the text isn't certain.
- A search of public code found no other reader.

## Sources

- Date: [Ultimate Race Pro](https://archive.org/details/UltimateRacePro): `CAREDI1.BF` is dated 12 January 1998
- <https://en.wikipedia.org/wiki/Ultimate_Race_Pro>
- [Game Extractor, `Viewer_BF_BANKFILEV113_IMAGE.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BF_BANKFILEV113_IMAGE.java)
- [Game Extractor, `Plugin_BF_BANKFILEV113.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_BF_BANKFILEV113.java)
