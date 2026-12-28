---
id: xilam-derf
name: "DERF film (Xilam)"
also_known_as: ["Stupid Invaders film", "VDS", "VDO"]
kinds: ["video"]
extensions: ["vds", "vdo"]
mime_types: []
platforms: ["Windows", "Dreamcast"]
developers: ["Xilam"]
first_released: "<=2000"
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

# DERF film (Xilam)

Films in 24-bit colours from the adventure game Stupid Invaders (2000). Squares of 8 × 8 pixels are split down to 2 × 2 and copied from the frame before or the ready part of the same frame, also mirrored or turned over. What can't be copied is stored in the way of JPEG.

## How to recognise it

The file starts with the letters `DERF`. Sound files of the game start with them too, but have the number 1 or 2 after them.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/derf.rs`

## Samples

None recorded yet.

## Original software

- [Stupid Invaders, demo](https://archive.org/details/StupidInvadersDemo), Xilam, 2001, Windows, installer
- [Stupid Invaders](https://archive.org/details/stupid-invaders-german-deutsch), 2000, Windows, German, images of the four CDs

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `DERF` |
| 4 | 4 | size, often less than that of the file |
| 8 | 2 | number of frames |
| 10 | 2 | width, a multiple of 8 |
| 12 | 2 | height, a multiple of 8 |
| 14 | 2 | frames in a second, 24. The tool shows 12 |
| 16 | 20 | unknown |

Then the parts follow. Each has a head of 16 bytes: two letters, 2 unknown bytes, the size with the head (4 bytes), 8 unknown bytes.

| Letters | Part |
|---|---|
| `FK` | key frame |
| `KB` | other frame. It can be empty |
| `CM` | sound with one channel |
| `CS` | sound with two channels, left and right in turn |

**Sound.** 22,050 samples of 16 bits in a second. Each byte changes the last sample of its channel. The low 7 bits choose a step from this list, the highest bit means minus:

0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 19, 21, 23, 25, 28, 31, 34, 37, 41, 45, 50, 55, 60, 66, 73, 80, 88, 97, 107, 118, 130, 143, 157, 173, 190, 209, 230, 253, 279, 307, 337, 371, 408, 449, 494, 544, 598, 658, 724, 796, 876, 963, 1060, 1166, 1282, 1411, 1552, 1707, 1878, 2066, 2272, 2499, 2749, 3024, 3327, 3660, 4026, 4428, 4871, 5358, 5894, 6484, 7132, 7845, 8630, 9493, 10442, 11487, 12635, 13899, 15289, 16818, 18500, 20350, 22385, 24623, 27086, 29794, 32767

**Frame.** It has three streams side by side:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | offset of the flags |
| 4 | 4 | offset of the half bytes |
| 8 | | whole bytes and words |

The flags are read in numbers of 4 bytes, from the highest bit down. Of the half bytes the lower one of a byte comes first.

The squares of 8 × 8 go from left to right and from top to bottom. For each:

1. A flag is read. 1 means that this block isn't split. A block of 2 × 2 has no flag and is never split.
2. A square that is split has one more flag: 1 gives an upper and a lower half, 0 a left and a right half. A block that isn't square is split into two squares without a flag for the direction. Then both parts go through step 1, the upper or left one first.
3. A block that isn't split has a word of 2 bytes:

| Bits | Meaning |
|---|---|
| 0 | 1: take it from this frame. 0: from the frame before |
| 1–6 | x + 31 |
| 7–12 | y + 31, or y + 62 if it is taken from this frame |
| 13–15 | kind |

The shift x, y counts from the top left corner of the **8 × 8 square** in which the block lies, not from the block. The kinds are, with w and h the size of the block and s(column, row) the pixel in the source:

| Kind | Pixel in column i and row j |
|---|---|
| 0 | s(i, j) |
| 1 | s(i, h − 1 − j), upside down |
| 2 | s(w − 1 − i, j), mirrored |
| 3 | s(w − 1 − i, h − 1 − j) |
| 4 | s(j, i), columns and rows swapped |
| 5 | s(j, w − 1 − i) |
| 6 | s(h − 1 − j, i) |
| 7 | no copy, but a JPEG square. Only for 8 × 8 |

**JPEG square.** It has 192 numbers: for each of the 64 places in the zigzag order of JPEG one for the brightness, one for red and one for blue. First a half byte gives the form of the first four: for each bit from the lowest up, 0 means a word of 2 bytes, 1 a byte, both with sign. Then a half byte tells how it goes on, until all 192 are done. Numbers that are left out are 0. "Small" means a half byte with sign:

| Half byte | Meaning |
|---|---|
| 0 | one byte |
| 1 | one small number |
| 2 | again and again: a byte with how many to skip, then a byte. Skip 0 ends the square |
| 3 | the same with small numbers |
| 4 | the same as 2, but the skip is a half byte |
| 5 | skip is a half byte, numbers are small |
| 6 | a half byte: skip its upper 2 bits + 1, then lower 2 bits + 1 small numbers |
| 7 | a half byte: skip its upper 3 bits + 1, then lowest bit + 1 small numbers |
| 8 | a half byte: skip its highest bit + 1, then lower 3 bits + 1 small numbers |
| 9 | a half byte + 1 small numbers |
| 10 | skip is a half byte, numbers are words |
| 11 | skip is a byte, numbers are words |
| 12 | one word |

The numbers are multiplied with these tables (rows from the top), and the inverse cosine transform of JPEG gives values, to which 128 is added:

| Brightness | Red and blue |
|---|---|
| 3 2 2 3 5 8 10 12 | 3 4 5 9 20 20 20 20 |
| 2 2 3 4 5 12 12 11 | 4 4 5 13 20 20 20 20 |
| 3 3 3 5 8 11 14 11 | 5 5 11 20 20 20 20 20 |
| 3 3 4 6 10 17 16 12 | 9 13 20 20 20 20 20 20 |
| 4 4 7 11 14 22 21 15 | 20 20 20 20 20 20 20 20 |
| 5 7 11 13 16 21 23 18 | 20 20 20 20 20 20 20 20 |
| 10 13 16 17 21 24 24 20 | 20 20 20 20 20 20 20 20 |
| 14 18 19 20 22 20 21 20 | 20 20 20 20 20 20 20 20 |

These are the example tables of JPEG at quality 90. The change to red, green and blue is that of JPEG as well. All three parts have the full size of 8 × 8 pixels.

## Open questions and notes

- For green the tool uses a factor of 0.699 for the red part, where JPEG has 0.714, but its start value belongs to 0.714. It looks like a slip.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Stupid_Invaders>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
