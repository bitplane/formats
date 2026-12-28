---
id: ballad-of-solar-zimg
name: "Ballad of Solar ZIMG texture"
also_known_as: ["ZIMG"]
kinds: ["raster", "texture"]
extensions: ["zimg"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=2013"
date_basis: "sourced limit: the date of the program in the copy for Windows"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Ballad of Solar ZIMG texture

A very small texture format from the PC game Ballad of Solar: width, height and 16-bit pixels.

## How to recognise it

There is no signature. The file length is width × height × 2 + 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_ZCA_ZCA_2_ZIMG.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ZCA_ZCA_2_ZIMG.java): the whole format

## Samples

None recorded yet.

## Original software

- [Ballad of Solar](https://archive.org/details/ab_balladofsolar) (Windows)
- [Ballad of Solar: Brotherhood at War 1.1](https://archive.org/details/Ballad_of_Solar__Brotherhood_at_War_1.1_ios_6.1) (iOS 6.1)
- [Ballad of Solar: Brotherhood at War 1.1.1](https://archive.org/details/ballad_of_solar__brotherhood_at_war_1_1_1_android_1_6) (Android 1.6)

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | width, low byte first |
| 4 | 4 | height, low byte first |
| 8 | | pixels of 2 bytes, low byte first, top row first |

A pixel has 4 bits each for blue, green, red and opacity, from the lowest bits up.

## Open questions and notes

- A search of public code found no other reader.

## Sources

- Date, as a limit: [Ballad of Solar](https://archive.org/details/ab_balladofsolar), where `Ballad of Solar.exe` is dated 1 March 2013
- [Game Extractor, `Viewer_ZCA_ZCA_2_ZIMG.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ZCA_ZCA_2_ZIMG.java)
