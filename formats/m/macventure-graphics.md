---
id: macventure-graphics
name: "MacVenture graphics (PPIC)"
also_known_as: ["PPIC", "PACK"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["Classic Mac OS", "Apple IIGS"]
developers: ["ICOM Simulations"]
first_released: "<=1985"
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

# MacVenture graphics (PPIC)

Pictures of the MacVenture games by ICOM Simulations: Déjà Vu (1985), Uninvited (1986), Shadowgate (1987) and Déjà Vu II (1988). A PPIC is a black and white picture stored as one stream of bits, plain or with one of three Huffman tables. The Apple IIGS versions use the same coding for pictures in 16 colours. The first versions of the games have title screens in a simpler format, PACK.

## How to recognise it

There is no mark. In the games' files the pictures go in pairs: number 2n is the picture of object n and 2n + 1 its mask. An entry of 2 bytes is only the number of another picture.

A title file with a `PPIC` resource holds a PPIC; without one its data fork is a PACK picture.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the Macintosh games from their original files |
| [WebVenture](https://github.com/mrkite/webventure) | plays the Macintosh and Apple IIGS games in a browser |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [WebVenture's description of the file formats](http://seancode.com/webventure/formats.html): PACK, PPIC with pseudocode, how masks are used, and the Apple IIGS palette
- ScummVM: [`image.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/macventure/image.cpp), based on WebVenture

## Samples

None recorded yet.

## Original software

Déjà Vu, Uninvited, Shadowgate and Déjà Vu II for the Macintosh and Apple IIGS.

## Related formats

None known.

## Technical specification

### PPIC

Everything is one stream of bits, highest bit first:

1. Mode, 3 bits: 0 to 3.
2. Height: 1 bit; if set, 10 bits follow, otherwise 6.
3. Width: the same.
4. The picture.

A finished row takes a whole number of 16-bit words. On the Macintosh a pixel is one bit, and 1 is black.

**Mode 0:** the rows, not packed. In each row the last word holds only the bits that are needed.

**Modes 1 to 3** use a table of 17 codes for the values 0 to 15 and "repeat". In modes 1 and 2 the table is fixed:

| Mode 1 code | Value | Mode 2 code | Value |
|---|---|---|---|
| 000 | 0 | 00 | repeat |
| 001 | 15 | 01 | 0 |
| 0100 | 3 | 10 | 15 |
| 0101 | 5 | 11000 | 1 |
| 0110 | 6 | 11001 | 3 |
| 0111 | 7 | 11010 | 7 |
| 1000 | 8 | 11011 | 14 |
| 1001 | 9 | 11100 | 12 |
| 1010 | 10 | 11101 | 8 |
| 1011 | 12 | 111100 | 6 |
| 1100 | repeat | 1111010 | 2 |
| 11010 | 1 | 1111011 | 4 |
| 11011 | 2 | 1111100 | 9 |
| 11100 | 4 | 1111101 | 13 |
| 11101 | 11 | 1111110 | 11 |
| 11110 | 13 | 11111110 | 10 |
| 11111 | 14 | 11111111 | 5 |

In mode 3 the table comes first. Sixteen numbers s0 to s15 are read, packed together:

| Bits | Gives |
|---|---|
| 8 | s0 = v / 15, s2 = v mod 15 |
| 4 | s1 |
| 7 | s3 = v / 9, s8 = v mod 9 |
| 4 | s4 |
| 10 | s5 = v / 77, s6 = (v / 7) mod 11, s10 = v mod 7 |
| 6 | s7 = v / 6, s11 = v mod 6 |
| 3 | s9 |
| 4 | s12 = v / 3, s14 = v mod 3 |
| 2 | s13 |
| 1 | s15 |

s16 is 0. For i from 16 down to 1, each of si to s16 that is not less than s(i−1) goes up by 1. After that the 17 numbers are all different, and the one that is 16 means "repeat".

The lengths follow: 2 bits plus 1 for the first code. For each of the next 14, every 0 bit makes the length 1 longer and a 1 bit ends. Codes are given out in order from 0, each one starting where the last ended. The last two codes share the rest: they start with the length so far and grow until both fit.

**The picture in modes 1 to 3:**

1. Flags: 5 bits if the width isn't a multiple of 4, otherwise 4 bits and a 0 added at the end.
2. For each row one value for each whole group of 4 pixels, high half of the byte first.
3. If the width isn't a multiple of 4, the last 1 to 3 pixels of all rows, from the top. With flag 1 they are packed one after another into 4-bit values from the table. Without it they are plain bits.
4. With flag 8, each row is undone from left to right by XOR: with flag 2 every byte with the byte before it, without it every 4 bits with the 4 bits before.
5. With flag 4, the rows are undone from the top by XOR with the row 4 above, or 8 above with flag 2.

**Repeat:** the last two values are kept. After a repeat code, 1 bit: 0 means that both become the last value. Then the count: 3 bits; if that is below 3, 4 more bits are added on the right; if it is still below 8, another 8 bits. The count less 1 is how many values to write, taking the two kept values in turn, the older first.

### PACK

The picture is 512 × 302, one bit per pixel. The first 512 bytes are skipped, and their meaning isn't known. The data gives 72 bytes a row, of which the first 64 count. For each byte n: 0x80 does nothing; above it, the next byte is repeated 257 − n times; below it, n + 1 bytes are copied.

### Apple IIGS

A pixel is 4 bits, so the width in the file is four times the number of pixels. The file `RESOURCE.DAT` has the 16 colours at byte 0x2D0, 16 bits each (blue in bits 0 to 3, green 4 to 7, red 8 to 11), and at 0x2F0 a table of 256 bytes that changes each pair of pixels before it is drawn.

## Open questions and notes

None recorded yet.

## Sources

- <https://en.wikipedia.org/wiki/MacVenture>
- [WebVenture's description of the file formats](http://seancode.com/webventure/formats.html)
- [`image.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/macventure/image.cpp)
