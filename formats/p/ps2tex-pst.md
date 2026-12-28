---
id: ps2tex-pst
name: "PS2Tex PST texture"
also_known_as: ["PS2Tex"]
kinds: ["texture"]
extensions: ["pst"]
mime_types: []
platforms: ["PlayStation 2"]
developers: ["Ratbag Games"]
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
needs: ["samples", "original software", "specification"]
---

# PS2Tex PST texture

Textures of the PlayStation 2 game Saturday Night Speedway. The first letters look like the name and the version of the program that made the files.

## How to recognise it

The file starts with `PS2Tex V0.6` and a zero.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the textures of the game Saturday Night Speedway |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_PRE_OPEN_2_PST_PS2TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PRE_OPEN_2_PST_PS2TEX.java)

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched on 28 December 2026 for the game and for its other name, Stock Car Speedway, and one web search was made. Archive.org has only [the manual](https://archive.org/details/ps2_Saturday_Night_Speedway_USA).

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | `PS2Tex V0.6` and a zero |
| 12 | 4 | 3 for 8 bits per pixel, 4 for 4 bits |
| 16 | 4 | −1 |
| 20 | 4 | width |
| 24 | 4 | height |
| 28 | 12 | 1, 0 and an unknown number |
| 40 | 1,024 or 64 | palette: 256 or 16 colours of red, green, blue, opacity |
| | | the pixels |

Full opacity is 128. The palette with 256 colours has the order that the PlayStation 2 uses: in each group of 32 colours, 8 to 15 and 16 to 23 have changed places. The palette with 16 has the usual order.

The pixels are in the mixed order in which this console keeps 8-bit pictures when they are sent to its memory as 32-bit ones. For 4-bit pictures the low half of a byte is first made a pixel, then the high half, and the result is put in order as if it were an 8-bit picture.

## Open questions and notes

- This rests on one reader.

## Sources

- Date: [TheGamesDB: Saturday Night Speedway](https://thegamesdb.net/game.php?id=41313)
- Maker: [Wikipedia: Ratbag Games](https://en.wikipedia.org/wiki/Ratbag_Games)
- [`Viewer_PRE_OPEN_2_PST_PS2TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PRE_OPEN_2_PST_PS2TEX.java)
