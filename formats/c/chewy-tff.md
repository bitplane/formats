---
id: chewy-tff
name: "Chewy font (TFF)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["tff"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["New Generation Software"]
first_released: "<=1994"
date_basis: "sourced limit: the dates of the fonts on the CD of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Chewy font (TFF)

The font of Chewy: Esc from F5, an adventure game of 1995. All letters have the same size and one bit for a pixel.

## How to recognise it

The file starts with `TFF` and a zero byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM, [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/chewy/font.cpp)

## Samples

- [Chewy: Esc from F5](https://archive.org/details/chewy-esc-from-f5): `TXT/4X5.TFF`, `TXT/6X8.TFF` and `TXT/8X8.TFF`, all of 1994 (not opened)

## Original software

- [Chewy: Esc from F5](https://archive.org/details/chewy-esc-from-f5), Play Byte, 1997, a CD
- [Chewy: Esc von F5](https://archive.org/details/chewy-esc-von-f-5-1995-cdde), 1995, the German CD
- [Chewy, German demo](https://downloads.scummvm.org/frs/demos/chewy/chewy-dos-demo-de.zip), for DOS, from the [demos of ScummVM](https://www.scummvm.org/demos/)

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `TFF`, 0 |
| 4 | 4 | memory needed |
| 8 | 2 | number of letters |
| 10 | 2 | first character |
| 12 | 2 | last character |
| 14 | 2 | width |
| 16 | 2 | height |
| 18 | | pixels |

The letters come one after another, each by rows from the top. There is one bit for a pixel, highest bit first, and 1 belongs to the letter. **Nothing is filled up:** the next row and the next letter go on in the middle of a byte.

## Open questions and notes

- This page rests on one reader, the one in ScummVM.
- ScummVM moves on by the width minus 2 after each letter, unless the game sets another distance.

## Sources

- Date: the list of files of [Chewy: Esc from F5](https://archive.org/details/chewy-esc-from-f5); year of the game (1995) and maker: <https://en.wikipedia.org/wiki/Chewy:_Esc_from_F5>
- [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/chewy/font.cpp)
