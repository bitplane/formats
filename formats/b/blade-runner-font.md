---
id: blade-runner-font
name: "Blade Runner font (FON)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fon"]
mime_types: []
platforms: ["Windows"]
developers: ["Westwood Studios"]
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

# Blade Runner font (FON)

The fonts of the adventure game Blade Runner by Westwood Studios (1997). Every letter is a small picture with 16-bit colours.

## How to recognise it

There is no signature. The numbers at 0, 4, 8 and 12 must fit the size of the file: 16 + 20 × number of letters + 2 × number of pixels.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the game |
| [BladeRunnerSubtitles](https://github.com/antoniou79/BladeRunnerSubtitles) | tools for subtitles; its fontCreator shows a font as PNG and makes new ones |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM, [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/bladerunner/font.cpp)
- BladeRunnerSubtitles, [`fonFileLib.py`](https://github.com/antoniou79/BladeRunnerSubtitles/blob/41cb4aaa22cba1b69f1a7dbc7d7b86dd789052e7/fontCreator/fonFileLib.py)

## Samples

None recorded yet.

## Original software

- [Blade Runner, European edition](https://archive.org/details/blade-2_202512), Westwood Studios, November 1997, four discs, for Windows
- [Blade Runner](https://archive.org/details/bladeruncdrom), 1997

None of them was opened for this page.

## Related formats

- [Blade Runner pictures (IMG, SHP)](../b/blade-runner-graphics.md): the pictures of the same game

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of entries |
| 4 | 4 | largest width |
| 8 | 4 | largest height |
| 12 | 4 | number of pixels |
| 16 | 20 each | the entries |
| after them | 2 each | the pixels |

An entry has five numbers of 4 bytes: x offset (with sign), y offset, width, height, and the place of the first pixel. The place counts pixels, not bytes, from the start of the pixels.

Entry 0 is a special sign. The letter for character c is entry c + 1.

A pixel is a 16-bit number with 5 bits each for red, green and blue, blue lowest. If the highest bit is set, the pixel is clear; 0x8000 is used for that. The rows follow each other without gaps. The game can draw in these colours, or in one colour of its own.

## Open questions and notes

- The file `TAHOMA18.FON` is damaged: its number of entries doesn't fit what follows. The subtitle tools use only the first 176 entries of it, but count the place of the pixels with the number in the file.
- ScummVM doesn't draw a letter wider or higher than 100 pixels.

## Sources

- Date: <https://en.wikipedia.org/wiki/Blade_Runner_%281997_video_game%29>
- [`bladerunner.h`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/bladerunner/bladerunner.h), for the colours
- [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/bladerunner/font.cpp)
- [`fonFileLib.py`](https://github.com/antoniou79/BladeRunnerSubtitles/blob/41cb4aaa22cba1b69f1a7dbc7d7b86dd789052e7/fontCreator/fonFileLib.py)
