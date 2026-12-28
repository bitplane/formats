---
id: fallout-fon
name: "Fallout FON font"
also_known_as: ["FON"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fon"]
mime_types: []
platforms: ["DOS", "Windows", "Classic Mac OS"]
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

# Fallout FON font

The simpler of the two bitmap font formats of the games Fallout and Fallout 2, with one bit for each pixel. The game loads up to ten of them, named `font0.fon` to `font9.fon`.

## How to recognise it

There is no signature. The first 4 bytes are the number of characters, the next 4 the height, both with the low byte first.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Fallout 2 Community Edition](https://github.com/alexbatalov/fallout2-ce/blob/e97087b9582f37075db347a89898887320753f8b/src/text_font.cc) | a free rebuild of the game that reads the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FOnline developers, FON](https://fodev.net/files/fo2/fon.html): the format
- [Fallout 2 Community Edition, `text_font.cc`](https://github.com/alexbatalov/fallout2-ce/blob/e97087b9582f37075db347a89898887320753f8b/src/text_font.cc): the reader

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

[Fallout AAF font](../f/fallout-aaf.md) is the other font format of these games, with shades of brightness. Font files of Windows may also end in `.fon`, but have nothing to do with this one.

## Technical specification

All numbers have 4 bytes, the low byte first.

| Offset | Meaning |
|---|---|
| 0x00 | number of characters. It may be less than 256 |
| 0x04 | height of every character in pixels |
| 0x08 | space after each character in pixels |
| 0x0C | an address in memory, without a use in the file |
| 0x10 | another one |
| 0x14 | table of characters |

A character has 8 bytes in the table: the width in pixels, and the offset of its bits, counted from the end of the table. So the bits start at 0x14 + 8 × the number of characters.

Each row of a character starts with a new byte and takes (width + 7) / 8 bytes, rounded down. The highest bit is the leftmost pixel, and the top row comes first. A set bit is drawn in the colour of the text, a clear one leaves the background as it is.

A byte of a text is the number of the character. The next character starts after the width and the space from the header. Numbers without a character are skipped.

The program finds the length of the bits from the last entry of the table: its offset, plus its height times the bytes of a row.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia, Fallout](https://en.wikipedia.org/wiki/Fallout_(video_game)): the game came out in 1997. The format is at least as old
- [FOnline developers, FON](https://fodev.net/files/fo2/fon.html)
- [Fallout 2 Community Edition, `text_font.cc`](https://github.com/alexbatalov/fallout2-ce/blob/e97087b9582f37075db347a89898887320753f8b/src/text_font.cc)
