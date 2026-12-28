---
id: fallout-aaf
name: "Fallout AAF font"
also_known_as: ["AAF"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["aaf"]
mime_types: []
platforms: ["Windows", "DOS", "Classic Mac OS"]
developers: ["Interplay Productions"]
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
needs: ["date", "samples"]
---

# Fallout AAF font

A font with soft edges from the games Fallout and Fallout 2. Each pixel is a step of brightness, and the game mixes it with the colour of the text.

## How to recognise it

The file starts with `AAFF`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Fallout 2 Community Edition](https://github.com/alexbatalov/fallout2-ce/blob/e97087b9582f37075db347a89898887320753f8b/src/font_manager.cc) | a free rebuild of the game that reads the fonts |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FOnline developers, AAF](https://fodev.net/files/fo2/aaf.html): the format, by Noid
- [Fallout 2 Community Edition, `font_manager.cc`](https://github.com/alexbatalov/fallout2-ce/blob/e97087b9582f37075db347a89898887320753f8b/src/font_manager.cc): the reader

## Samples

None recorded yet.

## Original software

- [Fallout, demo](https://archive.org/details/FalloutDemo): 1997, `falldemo.zip` (20,529,953 bytes)
- [Fallout Interactive Demo 1.0](https://archive.org/details/FALLOUTtmInteractiveDemo1.0): 22 April 1997
- [Fallout on Steam](https://store.steampowered.com/app/38400/): the full game, sold for Windows
- [Fallout 2](https://archive.org/details/fallout-2-1998-interplay-cd): 1998, disc image
- [Fallout 2 on Steam](https://store.steampowered.com/app/38410/): sold for Windows
- [Fallout Classic 2.0.0.7](https://archive.org/details/fallout_classic_2.0.0.7_mac_gog_20240209): for macOS, as sold by GOG
- [Fallout 2 Classic 2.0.0.4](https://archive.org/details/fallout_2_classic_2.0.0.4_mac_gog_20240223): for macOS, as sold by GOG

The files are not visible in the file lists.

## Related formats

None known.

## Technical specification

Numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `AAFF` |
| 0x04 | 2 | height of the highest character |
| 0x06 | 2 | gap between characters |
| 0x08 | 2 | width of the space |
| 0x0A | 2 | gap between lines |
| 0x0C | 2,048 | table for the 256 characters, 8 bytes each |
| 0x80C | | pixels |

| Offset in an entry | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 4 | offset of the pixels, from 0x80C |

A pixel is one byte from 0 to 9. 0 is transparent and 9 is the full colour of the text. The rows aren't padded and the top one comes first.

Characters stand on a common bottom line: one that is lower than the highest character is drawn further down by the difference. The width of the space comes from the header, not from the table.

## Open questions and notes

- The older fonts of the same games have the ending `.fon`, one bit for a pixel and another layout.

## Sources

- Date: [Wikipedia, Fallout](https://en.wikipedia.org/wiki/Fallout_(video_game)): the game came out in 1997. The format is at least as old
- [FOnline developers, AAF](https://fodev.net/files/fo2/aaf.html)
- [Fallout 2 Community Edition, `font_manager.cc`](https://github.com/alexbatalov/fallout2-ce/blob/e97087b9582f37075db347a89898887320753f8b/src/font_manager.cc)
