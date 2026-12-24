---
id: tie-break-tennis-98-intro
name: "Tie Break Tennis 98 intro (ANM)"
also_known_as: []
kinds: ["animation"]
extensions: ["anm"]
mime_types: []
platforms: []
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "samples"]
---

# Tie Break Tennis 98 intro (ANM)

The film at the start of the game Tie Break Tennis 98. It has 256 colours and no sound.

## How to recognise it

There is no mark. The file is named `intro.anm`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [na_game_tool](https://nihav.org/game_tool.html) (Rust) | converts the film to AVI |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from the maker.

- [na_game_tool](https://nihav.org/game_tool.html) 0.6.0: `src/input/decoders/tie.rs`, source of a reader

## Samples

The file is part of the game.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From the source of na_game_tool. Numbers have 4 bytes, low byte first, unless noted.

The file begins with five numbers: width, height, number of pictures, pictures in a second, and one that isn't known. Width and height can be divided by 4.

Each picture begins with the length of its data. If the first byte of the data is 16, a palette follows it: 256 colours of red, green and blue, from 0 to 63. Then come codes for blocks of 4×4 pixels, from left to right and from the top down:

| Code | Meaning |
|---|---|
| 1 | a byte with the colour of the whole block |
| 4 | 16 bytes, one for each pixel, row by row |
| 8 | a number (2 bytes): that many blocks stay as in the picture before, this one included |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [na_game_tool](https://nihav.org/game_tool.html)
