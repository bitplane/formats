---
id: drome-racers-pctexture
name: "Drome Racers PCTEXTURE"
also_known_as: ["2TCP", "PCT2"]
kinds: ["texture"]
extensions: ["pctexture", "xbxtexture"]
mime_types: []
platforms: ["Windows"]
developers: ["Attention to Detail"]
first_released: "<=2002"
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

# Drome Racers PCTEXTURE

Textures of the racing game Drome Racers, for Windows and perhaps the Xbox.

## How to recognise it

The file starts with `2TCP`, which is "PCT2" read backwards.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the game's `.gtc` archives and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_GTC_PCTEXTURE_2TCP`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_GTC_PCTEXTURE_2TCP.java)

## Samples

None recorded yet.

## Original software

- [Drome Racers](https://archive.org/details/DromeRacers041572002) (Windows, CD, 2002)
- [Xbox version](https://archive.org/details/lego-drome-racers-xbox), never sold, of 11 July 2003

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers are 4 bytes long, with the low byte first.

| Offset | Meaning |
|---|---|
| 0 | `2TCP` |
| 4 | width |
| 8 | height |
| 12 | 32 |
| 16 | 24 |
| 20 | number of sizes |
| 24 | 0 or 256 |
| 28 | 0 or 1 |
| 32 | 0 or 1 |
| 36 | 0, 8 bytes |
| 44 | kind of pixels |
| 48 | 16 bytes of CC |
| 64 | the palette or the pixels |

| Kind | What follows |
|---|---|
| 1 | blue, green, red, opacity |
| 2 | 256 colours of blue, green, red and opacity, then the numbers of the colours |
| 3 | DXT3 |

The bottom row comes first.

## Open questions and notes

- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Drome_Racers>
- [`Viewer_GTC_PCTEXTURE_2TCP`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_GTC_PCTEXTURE_2TCP.java)
- Maker: <https://en.wikipedia.org/wiki/Drome_Racers>
