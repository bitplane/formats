---
id: crystal-dynamics-war
name: "Crystal Dynamics !WAR picture"
also_known_as: ["!WAR"]
kinds: ["raster", "texture"]
extensions: ["war"]
mime_types: []
platforms: ["Windows"]
developers: ["Crystal Dynamics"]
first_released: "<=2001"
date_basis: "sourced limit: the year of Soul Reaver 2"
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

# Crystal Dynamics !WAR picture

Pictures without packing from the Windows versions of Legacy of Kain: Soul Reaver 2 and, by Game Extractor's list, Tomb Raider: Legend, Anniversary and Underworld. The name used here comes from the four letters at the start, which are "RAW!" read backwards.

## How to recognise it

The file starts with `!WAR`. The next number is 128, the place of the pixels.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the games' `.000` archives and shows these pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_000_9_WAR_WAR.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_000_9_WAR_WAR.java): the header and the pixels

## Samples

None recorded yet.

## Original software

- [Legacy of Kain: Soul Reaver 2, demo](https://archive.org/details/sr2demosetup), 2001, for Windows
- [Legacy of Kain: Soul Reaver 2, Polish edition](https://archive.org/details/soul-reaver-2_202509), 2001, for Windows
- [Tomb Raider: Legend, demo](https://archive.org/details/TombRaiderLegends), 2006, for Windows
- [Tomb Raider: Legend, three demos](https://archive.org/details/trtlt_trl_demo), June 2006, for Windows

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers are 4 bytes long, with the low byte first.

| Offset | Meaning |
|---|---|
| 0 | `!WAR` |
| 4 | 128, the place of the pixels |
| 8 | length of the pixels |
| 12 | 3, meaning not known |
| 16 | 112, meaning not known |
| 20 | width |
| 24 | height |
| 28 | meaning not known |
| 32 | bits per pixel: 32 or 16 |
| 36, 40, 44, 48 | number of bits for opacity, blue, green and red |
| 52, 56, 60, 64 | bit masks for opacity, blue, green and red |
| 68 | 44 bytes of 0 |
| 112 | 8 bytes of 255 |
| 120 | 8 bytes of 0 |

Pixels with 32 bits are stored as blue, green, red, opacity. For 16 bits the reader takes 5 bits each for red, green and blue and the highest bit for opacity; it doesn't use the masks. The top row comes first.

## Open questions and notes

- A search of public code found no other reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Soul_Reaver_2>
- [Game Extractor, `Viewer_000_9_WAR_WAR.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_000_9_WAR_WAR.java)
