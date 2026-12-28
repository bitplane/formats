---
id: screamer-rally-spr
name: "Screamer Rally SPR pictures"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["spr"]
mime_types: []
platforms: ["DOS"]
developers: ["Milestone"]
first_released: "<=1997"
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

# Screamer Rally SPR pictures

Pictures of the racing game Screamer Rally, several in one file, with palettes of 16-bit colours.

## How to recognise it

There is no signature. The first two numbers say how many pictures and palettes there are.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the files and shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_SPR_3_SPRTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_SPR_3_SPRTEX.java) and [`Plugin_SPR_3`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_SPR_3.java)

## Samples

None recorded yet.

## Original software

- [Bleifuss Rally](https://archive.org/details/srally_202010) (1997): the CD of the German version
- [Screamer Rally](https://archive.org/details/screamerrally-1997) (1997)

## Related formats

- [Screamer 2 and Screamer Rally BKK pictures](../s/screamer-2-bkk.md): other pictures of the same series of games

## Technical specification

Numbers have 4 bytes, the low byte first. The number of pictures, the number of palettes, the length of the data, and then 24 bytes for each picture:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | not known |
| 8 | 4 | width |
| 12 | 4 | height |
| 16 | 4 | place of the pixels, counted from the end of the palettes |
| 20 | 4 | number of the palette, from 0 |

After the list come the palettes, 512 bytes each: 256 colours with blue in bits 0 to 4, green in 5 to 10 and red in 11 to 15. Then come the pixels, one byte each, top row first.

## Open questions and notes

- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Screamer_Rally>
- [`Viewer_SPR_3_SPRTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_SPR_3_SPRTEX.java)
- [`Plugin_SPR_3`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_SPR_3.java)
