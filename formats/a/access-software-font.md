---
id: access-software-font
name: "Access Software game font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["DOS"]
developers: ["Access Software"]
first_released: "<=1992"
date_basis: "sourced limit: the year of Amazon: Guardians of Eden"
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

# Access Software game font

Fonts from two DOS adventures by Access Software: Martian Memorandum and Amazon: Guardians of Eden (1992). The two games keep their letters in quite different ways. The older one doesn't store pixels but lines to draw.

## How to recognise it

There is no signature.

## Versions and variants

| Game | How a letter is stored |
|---|---|
| Martian Memorandum | horizontal and vertical lines |
| Martian Memorandum, second kind | 8 × 8 pixels, 1 bit each |
| Amazon | pixels with a few bits each |

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays both games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM, [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/access/font.cpp)

## Samples

None recorded yet.

## Original software

- [Martian Memorandum, demo](https://archive.org/details/MartianMemorandumDemo), Access Software, 1991, for DOS
- [Amazon: Guardians of Eden, demo](https://archive.org/details/AmazonGuardiansOfEdenDemo), 1992, for DOS
- [Amazon: Guardians of Eden](https://archive.org/details/003122-AmazonGuardiansOfEden), 1992, seven disks, for DOS
- [Amazon: Guardians of Eden on CD](https://archive.org/details/amazon_guardians_of_eden_us_1993_DOS), 1993, for DOS

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**Lines.** ScummVM's reader for a stream of this kind expects:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of letters n, below 256 |
| 2 | 2 | size of the drawing data |
| 4 | n | width of each letter |
| 4 + n | 2 × n | place of each letter in the drawing data |
| 4 + 3 × n | | the drawing data |

A letter has first its horizontal lines, 3 bytes each: x of the start, x of the end, y. A single 0xFF ends them. Then come the vertical lines: x, y of the start, y of the end. Again 0xFF ends them. The pixel at the end of a line belongs to it. All lines have colour 3. The height isn't in the file.

**8 × 8 pixels.** 8 bytes for each letter, one for each row from the top, highest bit left. The first letter is the space.

**Amazon.** A letter starts with its width in 1 byte. Then come the rows from the top. A pixel has the number of bits that the font says, highest bit first, and each row starts with a new byte. 0 is clear, and the other values pick one of three colours that the program sets.

An index of numbers belongs to it: how many letters, bits for a pixel, height, and then the place of each letter. ScummVM keeps this index in its own data, taken from the game's program.

## Open questions and notes

- This page rests on one reader, the one in ScummVM.
- For Martian Memorandum, ScummVM brings the fonts with it as tables of its own, in the same form. The stream with a header isn't used for that game, and it isn't clear where it comes from.

## Sources

- Date and maker: <https://en.wikipedia.org/wiki/Amazon:_Guardians_of_Eden>
- [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/access/font.cpp)
