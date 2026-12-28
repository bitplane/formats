---
id: gorky-17-spr
name: "Gorky 17 SPR sprites"
also_known_as: ["spr1", "Odium SPR"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["spr"]
mime_types: []
platforms: ["Windows"]
developers: ["Metropolis Software"]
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
needs: ["date", "samples", "specification"]
---

# Gorky 17 SPR sprites

Pictures of the game Gorky 17, called Odium in North America. A file holds a list and then plain 16-bit pictures.

## How to recognise it

The file starts with `spr1`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the files and shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_SPR_SPR1_SPRTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_SPR_SPR1_SPRTEX.java) and [`Plugin_SPR_SPR1`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_SPR_SPR1.java)

## Samples

None recorded yet.

## Original software

- [Gorky 17, Polish](https://archive.org/details/gorky-17-poland): 1999, disc image
- [Odium, USA](https://archive.org/details/Odium_USA): `ODIUM.mdf` (592,934,496 bytes)
- [Gorky 17, Spanish](https://archive.org/details/gorky_202006): `gorky.iso` (731,826,176 bytes); archives such as `dat/01__port_barge/sprite.dat` (787,424 bytes) are on it
- [Gorky 17, German](https://archive.org/details/gorky-17-germany)
- [Gorky 17, Portuguese](https://archive.org/details/gorky-17-portugal)

That the pictures are in the files named `sprite.dat` is likely by the name, but not proven.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `spr1` |
| 4 | 4 | 0 |
| 8 | 4 | number of pictures |
| 12 | 8 each | the list: place of the picture (4 bytes), width (2), height (2) |

The highest bit of the width is also set and doesn't count.

A picture starts with the number −1 (4 bytes). Then come the pixels, 2 bytes each: red in bits 0 to 4, green in 5 to 10 and blue in 11 to 15.

## Open questions and notes

- What the highest bit of the width and the −1 say isn't known. There may be other kinds of pictures.
- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Gorky_17>
- [`Viewer_SPR_SPR1_SPRTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_SPR_SPR1_SPRTEX.java)
- [`Plugin_SPR_SPR1`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_SPR_SPR1.java)
