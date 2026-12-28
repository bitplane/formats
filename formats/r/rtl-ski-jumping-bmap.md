---
id: rtl-ski-jumping-bmap
name: "RTL Ski Jumping BMAP picture"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["bmap"]
mime_types: []
platforms: ["Windows"]
developers: ["VCC Entertainment"]
first_released: "<=2001"
date_basis: "sourced limit: the year in the name of the older game"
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

# RTL Ski Jumping BMAP picture

Pictures of the games RTL Ski Jumping 2001 and RTL Skispringen 2002, kept in their `.es` archives.

## How to recognise it

The file starts with the letters `BMAP`, and the next number is 1.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_ES_ES_BMAP_BMAP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ES_ES_BMAP_BMAP.java): the header and the pixels

## Samples

None recorded yet.

## Original software

- [Skoki Narciarskie 2001](https://archive.org/details/skoki-narciarskie-2001-gra) (VCC Entertainment, 2001, Windows): the CD, in Polish
- [Skoki Narciarskie 2002](https://archive.org/details/skoki-narciarskie-2002) (VCC and Axel Springer, 2001, Windows), in Polish: a smaller package without the music

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first and take 4 bytes.

| Offset | Meaning |
|---|---|
| 0 | `BMAP` |
| 4 | 1, meaning not known |
| 8 | 0 |
| 12 | width |
| 16 | height |
| 20 | 512 or 1024, meaning not known |
| 24 | 5, meaning not known |
| 28 | 0 |
| 32 | pixels |

Each pixel has 4 bytes: blue, green, red and opacity. The top row comes first, and nothing is packed.

## Open questions and notes

- The comment in Game Extractor's code says red comes first, but the code takes blue first.
- A search of public code found no other reader.
- The two games in Polish are by the same maker and have the same years. They are probably the Polish editions of RTL Ski Jumping 2001 and RTL Skispringen 2002, but no source that says so was found.
- An older game of the series, [Skispringen 2000](https://archive.org/details/Skispringen2000RTL), keeps its data in a `.pak` file.

## Sources

- [Game Extractor, `Viewer_ES_ES_BMAP_BMAP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ES_ES_BMAP_BMAP.java)
- [Skoki Narciarskie 2001 on archive.org](https://archive.org/details/skoki-narciarskie-2001-gra): maker
