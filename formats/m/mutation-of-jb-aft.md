---
id: mutation-of-jb-aft
name: "Mutation of J.B. font (AFT)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["aft"]
mime_types: []
platforms: ["DOS"]
developers: ["Invention"]
first_released: "<=1996"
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

# Mutation of J.B. font (AFT)

The fonts of the Slovak adventure game Mutation of J.B. (1996): `sysfnt.aft` for the menus and `font1.aft` for speech. The file is scrambled.

## How to recognise it

There is no signature that can be seen, as all bytes are scrambled.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM, [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mutationofjb/font.cpp) and [`encryptedfile.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mutationofjb/encryptedfile.cpp)

## Samples

None recorded yet.

## Original software

- [Mutation of J.B.](https://archive.org/details/mutation-of-jb) (1996, DOS): the German CD-ROM
- [Mutation of J.B., budget edition](https://archive.org/details/tgs-030-v-2-track-01) (TopWare, August 1998)

None of them was opened for this page.

## Related formats

None known.

## Technical specification

**Scrambling.** Every byte is combined by exclusive or with a byte from a table of 256 bytes. The table starts again every 256 bytes, so the byte at place n uses entry n mod 256. The table is part of the program.

**After that:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 726 | header, and perhaps a palette; not explained |
| 726 | 2 | number of letters, low byte first |
| 728 | 7 | 0 |
| 735 | | the letters |

A letter has its character code, width and height (1 byte each), then a byte for each pixel, by rows from the top. A program must read them one after another, as there is no list of places.

Pixel 0 is clear. For the others, the colour on the screen is the wanted colour + pixel − 16. In the speech font, pixel 17 is always colour 192.

## Open questions and notes

- This page rests on one reader, the one in ScummVM.

## Sources

- Date and maker: <https://en.wikipedia.org/wiki/Mutation_of_J.B.>
- [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mutationofjb/font.cpp)
- [`encryptedfile.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mutationofjb/encryptedfile.cpp)
