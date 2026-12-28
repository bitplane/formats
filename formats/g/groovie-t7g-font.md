---
id: groovie-t7g-font
name: "7th Guest font (Groovie)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["DOS", "Windows", "Classic Mac OS"]
developers: ["Trilobyte"]
first_released: "<=1993"
date_basis: "sourced limit: the year of the game"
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

# 7th Guest font (Groovie)

The font of The 7th Guest (1993), the first game with Trilobyte's Groovie engine. The letters are small pictures with a byte for each pixel.

## How to recognise it

There is no signature. The file starts with 128 bytes that lead from a character to a letter, and the first place after them is where the places end.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM, [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/groovie/font.cpp)

## Samples

- `T7G/INSTALL/SPHINX.FNT` (11,112 bytes) on the disc of the version for Windows 95, linked below. ScummVM reads the font from a file of this name

## Original software

- [The 7th Guest, version for Windows 95](https://archive.org/details/t7gdisk1): 1997, both discs
- [The 7th Guest 2.0](https://archive.org/details/the-7th-guest-version-2.0): 1993, for DOS, disc images
- [The 7th Guest, Macintosh](https://archive.org/details/the-7th-guest-1996-macintosh-cd-rom): 1996, disc image
- [The 7th Guest on Steam](https://store.steampowered.com/app/255920/): sold for Windows

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 128 | the number of the letter for each character from 0 to 127 |
| 128 | 2 each | place of each letter from the start of the file, low byte first |

The number of letters isn't written down. It is the highest number in the first table, plus 1.

A letter starts with its width (1 byte) and a byte of unknown meaning. Then come the pixels, one byte each, by rows from the top. **The byte 0xFF ends the letter.** The height is the number of pixels divided by the width. The letters follow each other without gaps, in the order of the places.

ScummVM copies all pixels to the screen, also colour 0, so the letters have no clear pixels.

## Open questions and notes

- This page rests on one reader, the one in ScummVM.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_7th_Guest>
- [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/groovie/font.cpp)
