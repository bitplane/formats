---
id: lords-of-the-realm-vas
name: "Lords of the Realm animation (VAS)"
also_known_as: []
kinds: ["animation"]
extensions: ["vas"]
mime_types: []
platforms: ["DOS"]
developers: ["Impressions Games"]
first_released: "1994"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Lords of the Realm animation (VAS)

Films without sound from the game Lords of the Realm. They have up to 320 × 200 pixels in 256 colours.

## How to recognise it

There is no mark. The file begins with 0 or 1 (2 bytes).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [na_game_tool](https://nihav.org/game_tool.html) (Rust) | converts the films to AVI |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from the maker.

- [na_game_tool](https://nihav.org/game_tool.html) 0.6.0: `src/input/decoders/vas.rs`, source of a reader

## Samples

The files are part of the game.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From the source of na_game_tool. Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 0: packed, 1: not packed |
| 2 | 2 | number of pictures |
| 4 | 4 | not known |
| 8 | 2, 2 | width and height; both 0 for 320 × 200 |
| 12 | 4 | not known |
| 16 | 4 each | place of each picture, from the start of the file |

In files that aren't packed the palette follows: 256 colours of red, green and blue, from 0 to 63. Packed files take it from a file with the same name and the extension `.256`.

A picture has four parts. The first holds the pixels 0, 4, 8 and so on of all rows, the second holds 1, 5, 9 and so on. Without packing they simply follow each other.

A packed part begins with 8 bytes: its length with these 8 bytes (2), its length after unpacking (2), two colours (1 each), and the method (2).

*Method 0.* The upper two bits of a code say what to do, the lower six bits are the number of pixels less 1:

| Upper bits | Meaning |
|---|---|
| 0 | repeat the next byte |
| 1 | repeat the first colour |
| 2 | repeat the second colour |
| 3 | copy the bytes that follow |

*Method 1.* Codes of 2 bytes. The lower 15 bits are the number of pixels less 1. If the top bit is 0, they stay as in the picture before. If it is 1, a byte follows for each pixel, and is joined with the old value by exclusive or.

## Open questions and notes

The file doesn't say how fast the film runs. na_game_tool takes 10 pictures in a second.

## Sources

- [dexvert: list of formats](https://github.com/Sembiance/dexvert/blob/master/SUPPORTED.md): the name
- Date: <https://en.wikipedia.org/wiki/Lords_of_the_Realm>
- [na_game_tool](https://nihav.org/game_tool.html)
