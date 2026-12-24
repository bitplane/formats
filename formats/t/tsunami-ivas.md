---
id: tsunami-ivas
name: "Tsunami Media animation (IVAS)"
also_known_as: []
kinds: ["animation"]
extensions: []
mime_types: []
platforms: ["DOS"]
developers: ["Tsunami Media"]
first_released: "<=1996"
date_basis: "sourced limit: the last year in which the company published games"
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

# Tsunami Media animation (IVAS)

Films from adventure games by Tsunami Media, some with sound. They have up to 320 × 240 pixels in 256 colours. They are kept in the games' own archives, which end in `.rlb`.

## How to recognise it

`IVAS` at offset 816

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [na_game_tool](https://nihav.org/game_tool.html) (Rust) | takes the films out of the archives and converts them to AVI |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from the maker.

- [na_game_tool](https://nihav.org/game_tool.html) 0.6.0: `src/input/decoders/ivas.rs`, source of a reader

## Samples

The files are part of the games.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From the source of na_game_tool. Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 6 | not known |
| 6 | 4 | number of blocks |
| 10 | 2 | pictures in a second |
| 12 | 2 | pictures in each block |
| 14 | 2 | way of drawing |
| 16 | 2 | not known |
| 18 | 2, 2 | width and height |
| 22 | 4 | not known |
| 26 | 2, 2 | first colour and number of colours |
| 30 | 2 | not known |
| 32 | 768 | palette: red, green and blue from 0 to 255 |
| 800 | 16 | not known |
| 816 | | the blocks |

**A block** begins with `IVAS`, its length (4 bytes) and 40 bytes that aren't known. Then comes a list with 12 bytes for each picture: a number not known (2), the place of the picture from the start of the block (4), a number not known (4), and two bytes for the kind. What stands between the list and the first picture is sound: one channel, 8 bits without sign, 11,025 values in a second.

**A picture** begins with a number of 2 bytes for each row: the place of the row's data from the start of the picture. 0 means that the row stays as it was.

If the first byte of the kind is 0, the row has one byte for each pixel. Otherwise it has codes:

| Code | Meaning |
|---|---|
| 0–127 | that many pixels follow |
| 128–191 | copy (code − 128) pixels from the same place in the kept picture |
| 192–255 | the next byte is repeated (code − 192) times |

If the second byte of the kind is 254 or 255, this picture is kept for the codes in later ones.

**Order of pixels.** In files with one picture in each block, pixels go from left to right, and only the lowest 4 bits of the speed count. In files with more, a row is stored in four parts: first the pixels 0, 4, 8 and so on, then 1, 5, 9 and so on.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Tsunami_Games>
- [na_game_tool](https://nihav.org/game_tool.html)
