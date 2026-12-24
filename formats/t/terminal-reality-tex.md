---
id: terminal-reality-tex
name: "Terminal Reality TEX texture"
also_known_as: ["BloodRayne TEX"]
kinds: ["texture"]
extensions: ["tex"]
mime_types: []
platforms: ["Windows"]
developers: ["Terminal Reality"]
first_released: "<=2003"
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

# Terminal Reality TEX texture

Textures from later games of Terminal Reality. Two layouts are known: one from the Windows version of BloodRayne (archives of the kind POD3) and one from Ghostbusters: The Video Game Remastered (POD6).

## How to recognise it

There is no signature. The first number is 2 in BloodRayne and 7 in Ghostbusters.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the `.pod` archives of both games and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_POD_POD3_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_POD_POD3_TEX.java) and [`Viewer_POD_POD6_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_POD_POD6_TEX.java)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Terminal Reality RAW](../t/terminal-reality-raw.md): the pictures of the company's older games

## Technical specification

Numbers are 4 bytes long, with the low byte first.

**BloodRayne**, header of 24 bytes:

| Offset | Meaning |
|---|---|
| 0 | 2 |
| 4 | kind of pixels |
| 8 | width |
| 12 | height |
| 16 | 0 |
| 20 | number of sizes, less 1 |

| Kind | What follows the header |
|---|---|
| 1 | palette of 256 colours (red, green, blue), then the numbers of the colours |
| 2 | data that isn't known, then grey pixels of one byte |
| 3 | blue, green, red, opacity |

In kind 2 the reader counts from the end of the file: it adds up the lengths of all sizes, each with half the width and height of the one before, and starts there. The largest picture comes first.

**Ghostbusters**, header of 52 bytes:

| Offset | Meaning |
|---|---|
| 0 | 7 |
| 4 | not known, 16 bytes |
| 20 | 0 |
| 24 | kind of pixels |
| 28 | width |
| 32 | height |
| 36 | 8 |
| 40 | number of sizes, less 1 |
| 44 | 0, 8 bytes |

| Kind | Pixels |
|---|---|
| 3, 24 | red, green, blue, opacity |
| 43 | DXT1 |
| 47 | red and green only |
| 50 | DXT5 |

## Open questions and notes

- The remarks in the reader also name kind 72, DXT5 in another order, but the code has nothing for it.
- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/BloodRayne_(video_game)>
- [`Viewer_POD_POD3_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_POD_POD3_TEX.java)
- [`Viewer_POD_POD6_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_POD_POD6_TEX.java)
