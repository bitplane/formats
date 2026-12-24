---
id: grim-fandango-laf
name: "Grim Fandango font (LAF)"
also_known_as: ["LucasArts Font", "GrimE font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["laf"]
mime_types: []
platforms: ["Windows"]
developers: ["LucasArts"]
first_released: "<=1998"
date_basis: "sourced limit: the year of the game"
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

# Grim Fandango font (LAF)

The fonts of the adventure game Grim Fandango by LucasArts (1998). The letters have a black edge and take their colour from the game.

## How to recognise it

There is no signature. The numbers at offset 0 and 4 fit the size of the file: 32 + 18 × number of letters + size of the pixels.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM, [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/grim/font.cpp), function `BitmapFont::load`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [LucasArts NUT font](../l/lucasarts-nut-font.md): fonts of older LucasArts games

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of letters |
| 4 | 4 | size of the pixels in bytes |
| 8 | 4 | height of a line |
| 12 | 4 | y to add to all letters |
| 16 | 8 | not explained |
| 24 | 4 | first character |
| 28 | 4 | last character |
| 32 | 2 each | the character code of each letter |

Then comes a header of 16 bytes for each letter, in the same order:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | place of its picture, from the start of the pixels |
| 4 | 1 | how far to move on, with sign |
| 5 | 1 | x offset, with sign |
| 6 | 1 | y offset, with sign |
| 7 | 1 | not explained |
| 8 | 4 | width |
| 12 | 4 | height |

After all headers come the pixels. A pixel is a byte, by rows from the top: 0 is clear, 0x80 is black, and 0xFF is the colour of the text.

## Open questions and notes

- This page rests on one reader, the one in ScummVM.
- In the Chinese version, ScummVM reads the list at 32 the other way round, as the number of a letter for each character code.

## Sources

- Date: <https://en.wikipedia.org/wiki/Grim_Fandango>
- [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/grim/font.cpp)
