---
id: pba-bowling-2-tex
name: "PBA Bowling 2 TEX texture"
also_known_as: []
kinds: ["texture"]
extensions: ["tex"]
mime_types: []
platforms: ["Windows"]
developers: ["Bethesda Softworks"]
first_released: "<=2000"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "specification"]
---

# PBA Bowling 2 TEX texture

Pictures of the game PBA Bowling 2 with nothing but a size in front.

## How to recognise it

There is no signature. The length of the file is width × height × 4 + 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TEX.java)

## Samples

None recorded yet.

## Original software

- [PBA Bowling 2, demo](http://web.archive.org/web/20000818033042/http://www.bethsoft.com/downloads/demos/PBABowling2Demo.exe), Windows, 2000, archive copy from the maker's site; [the maker's page on the game](http://web.archive.org/web/20000521073806/http://www.bethsoft.com:80/games/pba2.html)

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | width, the low byte first |
| 4 | 4 | height |
| 8 | width × height × 4 | blue, green, red, opacity |

## Open questions and notes

- This rests on one reader.

## Sources

- Date, maker: [Wikipedia: PBA Tour Bowling 2](https://en.wikipedia.org/wiki/PBA_Tour_Bowling_2)
- [`Viewer_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TEX.java)
