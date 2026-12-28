---
id: interplay-m95
name: "M95 video (Interplay)"
also_known_as: ["Cyberia 2 video"]
kinds: ["animation"]
extensions: ["m95"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Interplay"]
first_released: "<=1995"
date_basis: "sourced limit: the dates of the sample films, September to December 1995"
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

# M95 video (Interplay)

The films of the adventure game Cyberia 2: Resurrection. Squares of 8 × 8 pixels are packed in 14 ways, and up to 14 frames share a block with their sound and palette.

## How to recognise it

There is no signature. The file starts with a table of 4 bytes for each block, and the first number is at least 2.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts it. Sound with 16 bits is left out |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/m95.rs`: a reader

## Samples

- [samples.mplayerhq.hu, `game-formats/cyberia2-m95`](https://samples.mplayerhq.hu/game-formats/cyberia2-m95/): films of the game, such as `gameover.m95` and `xatrix.m95`
- [Cyberia 2: Resurrection](https://archive.org/details/Cyberia_2_-_Resurrection_1995_Virgin): the first CD has many, such as `CRYO/000.M95`

## Original software

- [Cyberia 2: Resurrection](https://archive.org/details/Cyberia_2_-_Resurrection_1995_Virgin), Virgin, 1995; images of both CDs
- [Cyberia 2: Resurrection](https://archive.org/details/Xatrix_Entertainment_Cyberia_2_Resurrection_MSDOS_Win95_1996_Eng), 1996, for DOS and Windows 95; images of both CDs
- [Cyberia 2: Resurrection](https://archive.org/details/msdos_Cyberia_2_-_Resurrection_1995), 1995, for DOS

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The picture has 320 × 192 pixels, and the tool shows 14 frames in a second.

**Table of blocks**, from offset 0, at most 1024 entries. An entry of zeros ends it:

| Size | Meaning |
|---|---|
| 2 | start of the block in units of 2048 bytes |
| 1 | length in the same units |
| 1 | number of frames |

**Block.** It starts with 23 numbers of 4 bytes. All offsets count from the start of the block:

| Offset | Meaning |
|---|---|
| 0x00 | offsets of up to 14 frames |
| 0x38 | two unknown numbers |
| 0x40 | offset of the sound, or 0 |
| 0x44 | three unknown numbers |
| 0x50 | offset of the palette, or 0 |
| 0x54 | two unknown numbers |

The palette part starts with the number of the frame in this block, from 0 on, with which it begins (1 byte). Then come 768 bytes, red, green, blue up to 255. The sound is a complete WAV file for all frames of the block.

**Frame.** It starts with a number p of 2 bytes. If it isn't 0, packed pixels stand p bytes after the start of the frame. They are only used by the kind 4 below.

*Packed pixels.* A number of 2 bytes holds 16 flags, the lowest first. 1 means that one plain byte follows. 0 means a copy from 2 bytes: the low 10 bits are the distance back, the high 6 bits the length less 3. Distance 0 ends the data. The unpacked size is a multiple of 64.

*Squares.* After the number p comes one stream with the kinds and data of the squares of 8 × 8 pixels, from left to right and from top to bottom. A kind has 4 bits. A byte with two kinds, the lower half for the first square, is read whenever a new pair of squares starts; the data of the squares stand between these bytes. "Quarters" are 4 × 4 pixels in the order top left, top right, bottom left, bottom right.

| Kind | Data |
|---|---|
| 1 | 8 colours, then 3 bytes for each row, which give 3 bits for each pixel, low byte and lowest bits first |
| 2 | place in the last picture, row × 320 + column (2 bytes) |
| 3 | none: the square is the same as in the last picture |
| 4 | the next 64 of the packed pixels, row by row |
| 6 | for each quarter a place in the last picture (2 bytes) |
| 7 | for each quarter a place in **this** picture (2 bytes) |
| 8 | 2 colours, then a byte for each row, lowest bit first |
| 9 | for each of the 16 squares of 2 × 2, row by row, a move in the last picture (1 byte) |
| A | for each quarter 2 colours and 2 bytes with bits, lowest first |
| B | for each quarter 4 colours c0 to c3 and 2 bytes with bits, lowest first. A pixel with bit 0 is c0 in the upper two rows and c3 in the lower two. With bit 1 it is c1 in the left two columns and c2 in the right two |
| C | for each quarter a move in the last picture (1 byte) |
| D | for each quarter 4 colours and 4 bytes with 2 bits for each pixel, lowest first |
| E | none: the square stays as it is in the buffer, which is the picture **two** frames before |
| F | 64 plain pixels |

The kinds 0 and 5 aren't known to the reader. In a move the low 4 bits are the columns and the high 4 bits the rows, both with a sign, −8 to 7, counted from the place of the small square itself.

## Open questions and notes

- There are two picture buffers that are used in turn. That is why kind E goes back two frames.
- This rests on one reader. No search for a second one was made.

## Sources

- Date and samples: [samples.mplayerhq.hu](https://samples.mplayerhq.hu/game-formats/cyberia2-m95/)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
