---
id: hyperworks-g
name: "HyperWorks G picture"
also_known_as: ["G"]
kinds: ["raster"]
extensions: ["g"]
mime_types: []
platforms: ["Windows"]
developers: ["HyperWorks"]
first_released: "<=1995"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# HyperWorks G picture

A picture with 16 colours. It was used by HyperWorks, whose games came out under names such as Love Gun and Ucom. The packing works on blocks of 2 × 2 pixels and guesses the next block from the ones around it.

## How to recognise it

The bytes 00 7D 47 1A at the start, and the ending `.g`. GARbro also takes files without the first two bytes, so they may differ.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/HyperWorks/ImageG.cs): header, code tables and packing

## Samples

None recorded yet.

## Original software

- [Ace of Spades](https://archive.org/details/acespades), Love Gun, 7 March 1996, for Windows; image of the CD
- [Ace of Spades](https://archive.org/details/ace-of-spades-pc98), Love Gun, 7 December 1995, for the NEC PC-98; images of the floppy disks

GARbro names this game for the format. None of them was opened for this page, and whether the PC-98 version has the same pictures isn't known.

## Related formats

- [HyperWorks I24 picture](../h/hyperworks-i24.md): the format of the same maker for full colour
- [System-98 G picture](../s/system-98-g.md): another format with this ending

## Technical specification

Numbers in the header have 2 bytes, the low byte first.

| Offset | Meaning |
|---|---|
| 0x00 | 7D00 hex |
| 0x02 | 1A47 hex |
| 0x04, 0x06 | x, y on the screen, signed |
| 0x08, 0x0A | width, height |
| 0x0C | 16 colours of red, green, blue, one byte each with values 0 to 15 |
| 0x3C | not known |
| 0x40 | packed pixels |

The colours don't stand in the order of their numbers. The palette holds the colours 0, 1, 4, 5, 2, 3, 6, 7, 8, 9, 12, 13, 10, 11, 14, 15, in this order.

**Blocks.** The bits are read from the highest one of each byte. The picture is made of blocks of 2 × 2 pixels, in rows from left to right, the top row first. The width is rounded up to a multiple of 8 and the height to a multiple of 2. Pixels outside the picture count as colour 0. A block starts with one bit: 0 = copy blocks, 1 = a guessed block.

**Copy (0).** First comes the number of blocks, with code 1 below. If the value is 64 or more, a second value with code 1 follows and is added. Then comes the place to copy from, with code 2.

**Guessed block (1).** Its four pixels follow in the order upper left (UL), upper right (UR), lower left (LL), lower right (LR). For each there is a guess, made from the block above (A), the block to the left (L) and the block to the upper left (AL):

| Pixel | Usual guess | Not used if | Then the guess is |
|---|---|---|---|
| UL | A.UL | A.UL ≠ A.LL, and A.UL differs from AL.UL or from L.UL | L.UL if L.UL = L.UR, otherwise AL.LR |
| UR | A.UR | A.UR ≠ A.LR, and A.UR differs from AL.UR or from L.UR | L.UL if L.UL = UL, otherwise A.LL |
| LL | A.LL | A.LL ≠ UL, and A.LL differs from AL.LL or from L.LL | L.LR if L.LR = L.LL, otherwise L.UR |
| LR | A.LR | A.LR ≠ UR, and A.LR differs from AL.LR or from L.LR | L.LL if L.LL = LL, otherwise UL |

After each guess comes one bit. 0 = the guess is right. 1 = a place in a list follows, with code 3. There is one list for each guessed colour. At the start, the list for colour a is a + 1, a + 2 and so on up to a itself, modulo 16. The colour found moves to the front of its list.

**Code 1: number of blocks**

| Value | Bits | Value | Bits | Value | Bits |
|---|---|---|---|---|---|
| 0 | 00110011100101 | 23 | 001111100 | 46 | 01011011011 |
| 1 | 1 | 24 | 001111101 | 47 | 001000011110 |
| 2 | 000 | 25 | 010110111 | 48 | 001000011001 |
| 3 | 011 | 26 | 0010001010 | 49 | 001000101110 |
| 4 | 0100 | 27 | 0011001011 | 50 | 001100111101 |
| 5 | 00101 | 28 | 0011001101 | 51 | 001000101111 |
| 6 | 01010 | 29 | 0011001010 | 52 | 001100110000 |
| 7 | 001001 | 30 | 0011011111 | 53 | 001000011000 |
| 8 | 001110 | 31 | 0011110111 | 54 | 001100110001 |
| 9 | 010111 | 32 | 0101101000 | 55 | 001100111110 |
| 10 | 0011000 | 33 | 0101101011 | 56 | 001111011011 |
| 11 | 0011010 | 34 | 0101101001 | 57 | 001000011111 |
| 12 | 0101100 | 35 | 0101101100 | 58 | 001100111100 |
| 13 | 00100000 | 36 | 00100001101 | 59 | 001100111111 |
| 14 | 00100011 | 37 | 00100001110 | 60 | 001100111000 |
| 15 | 00110110 | 38 | 00100010110 | 61 | 001111011010 |
| 16 | 00111100 | 39 | 00110011001 | 62 | 010110110101 |
| 17 | 00111111 | 40 | 00110011101 | 63 | 010110110100 |
| 18 | 001000010 | 41 | 00111101100 | 64 | 00110011100100 |
| 19 | 001000100 | 42 | 01011010100 | 128 | 00110011100111 |
| 20 | 001100100 | 43 | 00110111100 | 192 | 001100111001101 |
| 21 | 001101110 | 44 | 00110111101 | 256 | 0011001110011000 |
| 22 | 001111010 | 45 | 01011010101 | 320 | 0011001110011001 |

**Code 2: place to copy from.** The first number counts blocks to the right (negative: to the left), the second counts rows of blocks up.

| Bits | Place | Bits | Place | Bits | Place |
|---|---|---|---|---|---|
| 11 | 0, 1 | 10011 | 0, 2 | 100001 | 4, 2 |
| 011 | 1, 1 | 01011 | 1, 2 | 100000 | 8, 2 |
| 101 | −1, 0 | 10001 | −1, 2 | 0100100 | −8, 1 |
| 0001 | −1, 1 | 001001 | −8, 0 | 100101 | −16, 0 |
| 00000 | −4, 0 | 001000 | −4, 1 | 0000101 | −8, 2 |
| 00111 | −2, 0 | 000011 | 8, 1 | 0000100 | 16, 1 |
| 00101 | 2, 1 | 010101 | −2, 2 | 0100101 | 16, 2 |
| 00110 | −2, 1 | 010011 | 2, 2 | 1001000 | −16, 1 |
| 01000 | 4, 1 | 010100 | −4, 2 | 1001001 | −16, 2 |

**Code 3: place in the list**

| Place | Bits | Place | Bits | Place | Bits |
|---|---|---|---|---|---|
| 0 | 1 | 5 | 00110 | 10 | 00011110 |
| 1 | 01 | 6 | 000110 | 11 | 00011111 |
| 2 | 0000 | 7 | 001110 | 12 | 00111111 |
| 3 | 0010 | 8 | 0001110 | 13 | 001111100 |
| 4 | 00010 | 9 | 0011110 | 14 | 001111101 |

The top row comes first.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.
- The tables were written out from the source by hand and with a small script. No file has been opened to test them.

## Sources

- [GARbro, `ImageG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/HyperWorks/ImageG.cs)
