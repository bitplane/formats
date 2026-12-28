---
id: trecision-font
name: "Trecision font (nlfont.fnt)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["Windows"]
developers: ["Trecision"]
first_released: "<=1998"
date_basis: "sourced limit: the year of Nightlong: Union City Conspiracy"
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

# Trecision font (nlfont.fnt)

The font of adventure games by the Italian company Trecision, such as Nightlong: Union City Conspiracy (1998). The letters have a shadow. They are stored as lengths of runs, and the colours take turns.

## How to recognise it

There is no signature. The file is called `nlfont.fnt`, and the letters start at offset 768.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM, [`graphics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/trecision/graphics.cpp), functions `loadFont` and `drawChar`

## Samples

None recorded yet.

## Original software

- [Nightlong: Union City Conspiracy](https://archive.org/details/nightlong_ITA), Trecision, 1998, Windows, Italian, images of the 3 CDs
- [Nightlong: Union City Conspiracy](https://archive.org/details/nightlong-union-city-conspiracy-german-pc), 1998, Windows, German

## Related formats

None known.

## Technical specification

The file starts with 256 entries of 3 bytes, one for each character: the place of its data (2 bytes, low byte first, counted from offset 768) and its width in pixels (1 byte).

All letters are 10 pixels high. The data is a list of bytes, each the length of a run of pixels. **The colours of the runs take turns: clear, shadow, text, then clear again.** Every row starts with clear, so a row without a clear pixel at its left edge starts with a 0. When the runs add up to the width, the next row begins. No byte says so.

The shadow is colour 0.

## Open questions and notes

- This page rests on one reader, the one in ScummVM.
- ScummVM puts corrected data in place of characters 140 and 156, the big and small letter œ.

## Sources

- Date and maker: <https://en.wikipedia.org/wiki/Nightlong:_Union_City_Conspiracy>
- [`graphics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/trecision/graphics.cpp)
