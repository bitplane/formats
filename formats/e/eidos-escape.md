---
id: eidos-escape
name: "Escape video (Eidos)"
also_known_as: ["Escape 102", "Escape 122", "Escape 124", "Escape 130", "Eidos RPL"]
kinds: ["video"]
extensions: ["rpl"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Eidos"]
first_released: "<=1996"
date_basis: "sourced limit: the files of the [demo of Big Red Racing](https://archive.org/details/BigRedRacingDemo) are of March 1996"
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

# Escape video (Eidos)

The video methods in the RPL films of games by Eidos on the PC. There are several that have little in common but the way of telling how many blocks stay as they were. The number names the method.

## How to recognise it

A film in the [Acorn Replay (ARMovie, RPL)](../a/acorn-replay.md) format with 100, 102, 122, 124 or 130 in the fifth line. Each picture starts with a number of 2 bytes:

| Method | Number | Pictures |
|---|---|---|
| 100 | unknown | unknown |
| 102 | 0x102 | 15 bits, YUV |
| 122 | 0x116 | 256 colours |
| 124 | 0x114 | 15 bits, RGB |
| 130 | 0x130 | YUV |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV](https://nihav.org/) | reads 102, 122, 124 and 130 |
| [FFmpeg](https://ffmpeg.org/) | reads 124 and 130 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- NihAV, [`escape.rs`](https://git.nihav.org/?p=nihav.git;a=blob;f=nihav-acorn/src/codecs/escape.rs): a reader of four methods
- FFmpeg, [`escape124.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/escape124.c) and [`escape130.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/escape130.c): other readers of two of them

## Samples

- [MPlayer samples: rpl](http://samples.mplayerhq.hu/game-formats/rpl/): the folders `bigredracing-escape122` and `escape124`, with `ESCAPE.RPL` and `PYRAMID.RPL`

## Original software

- [Big Red Racing, demo](https://archive.org/details/BigRedRacingDemo), Eidos, March 1996, for DOS
- [Tomb Raider](https://archive.org/details/TombRaiderOEMThrustmaster1997.iso), an edition of 1997 that came with Thrustmaster hardware, for DOS
- [Tomb Raider II, demo](https://archive.org/details/TOMBRAI2), November 1997, for Windows
- [Tomb Raider II](https://archive.org/details/TombRaiderIIStarringLaraCroftBySoldOutSoftware), a later cheap edition, for Windows
- [Tomb Raider III, demo](https://archive.org/details/TombRaiderIiiAdventuresOfLaraCroftDemo), for Windows
- [Joint Strike Fighter](https://archive.org/details/jointstrikefightereuropesoldoutsoftware), a later cheap edition, for Windows

## Related formats

- [Acorn Replay (ARMovie, RPL)](../a/acorn-replay.md) is the file around it.

## Technical specification

Each picture starts with 8 bytes: the number from the table above (2 bytes), flags (2 bytes) and the size of the picture with this head (4 bytes). Numbers have the low byte first. Then follow bits, the lowest bit of a byte first; numbers in them have the lowest bit first too. All pictures change the last one. Blocks go row by row from the top.

**Skip number.** In 102, 122 and 124 it tells how many blocks stay as they were. It is read bit by bit:

1. A bit. 0 means 0.
2. A number of 3 bits. If it isn't 7, the result is this number + 1.
3. A number of 7 bits. If it isn't 127, the result is this number + 8.
4. A number of 12 bits, in 102 of 15 bits. The result is this number + 135.

After the skipped blocks comes one that is changed, without another skip number in between. After it the next skip number is read.

### Escape 102

A block has 2 × 2 pixels with four values Y and one U and V, 5 bits each, as in [Acorn Replay (ARMovie, RPL)](../a/acorn-replay.md).

A bit is read. After **0** only the colour is new; a colour follows. After **1** follow

- a pattern p (3 bits)
- Y0 (5 bits)
- Y1 (5 bits), only if p isn't 0
- a bit; after 1 a colour follows, after 0 it stays

The top left pixel gets Y0. The top right, bottom left and bottom right get Y1 if bit 0, 1 or 2 of p is set, otherwise Y0.

**Colour:** a number i of 6 bits. Up to 48, the 5-bit numbers are U = (i mod 7 + 29) mod 32 and V = (i / 7 + 29) mod 32. If i is above 48, a number h of 2 bits follows, and U and V for i = 49 to 63 are:

| h | |
|---|---|
| 0 | 26,12 6,12 0,9 20,6 0,6 12,6 6,3 23,0 12,0 6,29 23,26 3,26 23,23 3,23 29,20 |
| 1 | 29,12 23,9 3,9 23,6 3,6 20,3 9,3 26,0 20,29 9,29 26,26 6,26 26,23 6,23 0,20 |
| 2 | 0,12 26,9 6,9 26,6 6,6 23,3 12,3 6,0 23,29 12,29 29,26 9,26 29,23 9,23 3,20 |
| 3 | 29,12 29,9 9,9 29,6 9,6 26,3 20,0 9,0 26,29 20,26 0,26 12,26 0,23 26,20 6,20 |

### Escape 122

After the head of 8 bytes stands the size of the palette in bytes (2 bytes) and the palette: red, green, blue up to 63. It can be shorter than 768 bytes or empty. The bits follow after it.

A block has 8 × 8 pixels, that is 16 small ones of 2 × 2. As long as a bit 0 is read, a small block follows and then 16 bits, one for each place, row by row; where the bit is 1, this block is put. After the bit 1 another bit is read. If it is 0, 16 bits follow, and for each 1 among them a small block of its own.

**Small block:** 4 bits m. If m is 0 or 15, a number i of 7 bits follows, and all four pixels have the colour 2i or 2i + 1. Otherwise two colours follow (8 bits each). Bit 0 of m chooses the colour for the top left pixel, then come the top right, bottom left and bottom right; 1 is the second colour.

### Escape 124

A block has 8 × 8 pixels again, with 16 small ones of 2 × 2. The small ones come from three lists. If the bit 1, 2 or 3 of the flags is set, a new list stands at the start of the picture, in this order:

| Bit | List | Length |
|---|---|---|
| 1 | 0 | d (4 bits), then 2 to the power of d entries |
| 2 | 1 | d (4 bits), then so many for each block of the picture |
| 3 | 2 | number n (20 bits), then n entries. d is the number of bits needed for n − 1 |

An entry has 4 bits and two colours of 15 bits (blue in the lowest 5 bits, then green, then red). The 4 bits choose the colours as in 122.

**Small block:** a bit is read. If it is 1, the list is changed: another bit follows, and the new list is

| Old list | Bit 0 | Bit 1 |
|---|---|---|
| 0 | 2 | 1 |
| 1 | 0 | 2 |
| 2 | 1 | 0 |

At the start of a picture the list is 1. Then follow d bits with the number of the entry. In list 1 the entries for this block are meant, so the number of the block, counted from 0, times 2 to the power of d is added.

**Block.** Here masks of 16 bits go by quarters: the bits 0 to 3 are the small blocks top left, top right, bottom left and bottom right of the top left quarter, 4 to 7 of the top right quarter, 8 to 11 of the bottom left and 12 to 15 of the bottom right.

1. As long as a bit 0 is read, a small block and a mask follow. The block is put to the places in the mask. M is all these masks joined by "or".
2. After the bit 1 another bit is read.
3. If it is **0**, 4 bits follow, one for each quarter. For a 1 all four bits of this quarter in M are turned round. For a 0, 4 more bits are read, and the bits of M are turned round where these are 1. Then for each 1 in M a small block follows. These go by rows of the block, not by quarters.
4. If it is **1** and bit 0 of the flags is set, then as long as a bit 0 is read, a small block and its place (4 bits, by rows) follow.

### Escape 130

The head has 16 bytes: 8 more follow the usual ones, their meaning isn't known. A block has 2 × 2 pixels: four values Y (0 to 63) and U and V (0 to 31). A mean of Y is kept for each block too. At first Y is 0 and U and V are 16.

**Skip number** here: a bit; 1 means 0. After 0 follow 3 bits, the result if they aren't 0. Then 8 bits, to which 7 is added, if they aren't 0. Then 15 bits, to which 262 is added.

After a changed block the skip number for the next follows. The values that aren't told new come from the block before this one, no matter if it was changed or skipped.

- A bit. **1:** s (6 bits), t (2 bits) and the mean / 2 (5 bits). The four values are mean + sign × step, limited to 0 to 63. The step for t is 2, 4, 10, 20. The signs are in the table below.
- **0:** another bit. If it is 1, all four values are the new mean. A third bit tells how it comes: 1 with 6 bits; 0 with 3 bits that add −4, −3, −2, −1, 1, 2, 3 or 4, mod 64. If the second bit is 0, Y stays as in the block before.
- Then a bit for the colour. 1: another bit; after 1 follow U and V (5 bits each), after 0 a number of 3 bits. For 0 to 7 it adds to U 1, 1, 0, −1, −1, −1, 0, 1 and to V 0, 1, 1, 1, 0, −1, −1, −1, mod 32.

**Signs** for the numbers s, for top left, top right, bottom left, bottom right:

| s | |
|---|---|
| 0–7 | 0000, −+00, +−00, −0+0, −++0, 0−+0, +−+0, −−+0 |
| 8–15 | +0−0, 0+−0, ++−0, −+−0, +−−0, −00+, −+0+, 0−0+ |
| 16–23 | 0000, +−0+, −−0+, −0++, −+++, 0−++, +−++, −−++ |
| 24–31 | 00−+, +0−+, −0−+, 0+−+, ++−+, −+−+, 0−−+, +−−+ |
| 32–39 | 0000, −−−+, +00−, 0+0−, ++0−, −+0−, +−0−, 00+− |
| 40–47 | +0+−, −0+−, 0++−, +++−, −++−, 0−+−, +−+−, −−+− |
| 48–53 | 0000, +0−−, 0+−−, ++−−, −+−−, +−−− |
| 54–63 | 0000 |

For the usual 8 bits Y is multiplied by 4. U and V stand for these values: 20, 28, 36, 44, 52, 60, 68, 76, 84, 92, 100, 106, 112, 116, 120, 124, 128, 132, 136, 140, 144, 150, 156, 164, 172, 180, 188, 196, 204, 212, 220, 228.

## Open questions and notes

- The two readers agree on 124 and 130. FFmpeg also leaves the last picture as it is if in 124 certain flags aren't set, and notes that it hasn't seen this in a file.
- For 102 and 122 only one reader was opened. No search for another one was made.
- FFmpeg says that the bits of a pixel in the head of the film are wrong for 124, at least sometimes: there are always 16.

## Sources

- Date: the files of the [demo of Big Red Racing](https://archive.org/details/BigRedRacingDemo) are of March 1996
- [`escape.rs`](https://git.nihav.org/?p=nihav.git;a=blob;f=nihav-acorn/src/codecs/escape.rs)
- [`escape124.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/escape124.c)
- [`escape130.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/escape130.c)
