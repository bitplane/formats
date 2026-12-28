---
id: prince-and-coward-font
name: "The Prince and the Coward font"
also_known_as: ["Galador font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["raw"]
mime_types: []
platforms: ["Windows"]
developers: ["Metropolis Software House"]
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

# The Prince and the Coward font

The font of the Polish adventure game The Prince and the Coward (1998), in the files `font1.raw` and `font3.raw`. A letter is a small picture with a byte for each pixel.

## How to recognise it

There is no signature. The place of the first letter is at offset 6.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM, [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/prince/font.cpp)

## Samples

None recorded yet.

## Original software

Not found as a free copy: the titles on archive.org and one web search gave no demo and no disc. The game is [on sale at GOG](https://www.gog.com/en/game/galador_the_prince_and_the_coward) with the title Galador: The Prince and the Coward.

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 5 | not explained |
| 5 | 1 | height of the font |
| 6 | 4 each | the letters, from the space (character 32) on |

A letter has the place of its pixels from the start of the file (2 bytes, low byte first), its width and its height (1 byte each).

The pixels are bytes, by rows from the top: 0 is clear, 1 and 3 are colour 0, and 2 is the colour of the text. Other values are drawn as they are.

## Open questions and notes

- This page rests on one reader, the one in ScummVM.

## Sources

- Date and maker: <https://en.wikipedia.org/wiki/The_Prince_and_the_Coward>
- [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/prince/font.cpp)
