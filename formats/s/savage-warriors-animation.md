---
id: savage-warriors-animation
name: "Savage Warriors animation (ANM)"
also_known_as: []
kinds: ["animation"]
extensions: ["anm"]
mime_types: []
platforms: ["DOS"]
developers: ["Atreid Concept", "Mindscape"]
first_released: "1995"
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

# Savage Warriors animation (ANM)

Films without sound from Savage Warriors, a fighting game for DOS. They have 256 colours.

## How to recognise it

`CHCK` and the bytes `00 01 03 00`. In the demo version of the game the files begin with these four bytes, without `CHCK`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [na_game_tool](https://nihav.org/game_tool.html) (Rust) | converts the films to AVI |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from the maker.

- [na_game_tool](https://nihav.org/game_tool.html) 0.6.0: `src/input/decoders/warrior_anm.rs`, source of a reader

## Samples

The files are part of the game.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From the source of na_game_tool. Numbers have the low byte first.

In the full game 4 extra bytes stand before every 4096 bytes of the file. The first four are `CHCK`. They are taken out before anything else. The demo doesn't have them.

There is no header. Each picture begins with:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | kind: 0 whole picture, 255 end of the film, other values for changes |
| 1 | 1 | not 0: a palette follows |
| 2 | 2 | not known |
| 4 | 2, 2 | width and height |
| 8 | 2, 2 | place of the picture, x and y |
| 12 | 4 | length of the packed data |
| 16 | 768 | palette, if there is one: red, green and blue from 0 to 255 |

**Changes.** Pairs of bytes, from the top left on. The first byte is the number of pixels to leave out. The second is a code: after 1 to 127, that many pixels follow; after 128 to 255, the next byte is repeated (256 − code) times; 0 does nothing. Two zeros end the picture.

**Whole pictures** are packed with DIET, a program that packs files for DOS. The packed data has `dlz` at offset 6, and the codes begin at offset 17. Bits are read from numbers of 2 bytes, lowest bit first. The next number is fetched as soon as the last bit of the old one is used. Whole bytes come from the same stream.

1. Bit 1: copy one byte. Bit 0: copy older bytes. Read one more bit A and a byte L. A second byte H starts at 255. The distance back is 65,536 − (256 × H + L).
2. If A is 0, read a bit. If it is 0, two bytes are copied; but if L is 255, read another bit: 0 is the end of the data, and 1 means nothing. If it is 1, read 3 bits, highest first; H becomes 247 plus these bits, and two bytes are copied.
3. If A is 1, H becomes 2 × H plus a bit (all of this without going above 8 bits). Read a bit. If it is 0, start with N = 2, and up to three times: read a bit and stop if it is 1, else H becomes 2 × H plus a new bit, and N doubles. Then take N from H.
4. The length after step 3 begins with 2. Up to four times: add 1, read a bit, and stop if it is 1. If none of them was 1, the length is now 6. Read a bit. If it is 1, add 1, and add 1 more if the next bit is 1. If it is 0, read another bit: after 0 the length is 9 plus 3 bits, after 1 it is 17 plus a byte.

## Open questions and notes

- The file doesn't say how fast the film runs. na_game_tool takes 10 pictures in a second.
- na_game_tool only reads pictures that fill the whole film.

## Sources

- [TrID's list](https://mark0.net/soft-trid-deflist.html): the same mark
- Date: <https://en.wikipedia.org/wiki/Savage_Warriors>
- [na_game_tool](https://nihav.org/game_tool.html)
