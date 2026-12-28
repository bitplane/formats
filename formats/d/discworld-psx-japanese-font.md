---
id: discworld-psx-japanese-font
name: "Discworld Japanese font (MULTIBYT.FNT)"
also_known_as: ["Tinsel PlayStation font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["PlayStation"]
developers: ["Teeny Weeny Games", "Perfect 10 Productions"]
first_released: ""
date_basis: "no source for the Japanese version"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Discworld Japanese font (MULTIBYT.FNT)

The Japanese letters of the adventure game Discworld on the PlayStation. The file is one big picture, 256 pixels wide and without a header, with 14 letters side by side.

## How to recognise it

There is no signature. The file is called `MULTIBYT.FNT`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM, [`psx_japan_font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/tinsel/psx_japan_font.cpp)

## Samples

None recorded yet.

## Original software

The Japanese version for the PlayStation was not found. The Internet Archive, searched by title and maker, has the [American version](https://archive.org/details/psx_discwrld) (PlayStation, 1995), which may not have this file. It was not opened for this page.

## Related formats

None known.

## Technical specification

The picture has 4 bits for a pixel. In each byte the low half is the left pixel. A row has 128 bytes, and the rows go from the top down.

A letter is 18 pixels wide and 17 high. 14 of them stand in a row, which takes 252 pixels; the last 4 are not used. Letter n is at

- x = (n mod 14) × 18
- y = (n ÷ 14, rounded down) × 17

Pixel 1 is black and pixel 2 is white. Everything else is clear. Which character has which number is up to the text files of the game. The numbers 10 and 32 stand for a new line and a space, and nothing is drawn for them.

## Open questions and notes

- This page rests on one reader, the one in ScummVM.

## Sources

- [`psx_japan_font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/tinsel/psx_japan_font.cpp)
- Maker: <https://en.wikipedia.org/wiki/Discworld_(video_game)>
