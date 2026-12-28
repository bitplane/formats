---
id: acorn-moving-blocks
name: "Moving Blocks (Acorn Replay)"
also_known_as: ["ARMovie video format 7", "Moving Blocks HQ", "Super Moving Blocks"]
kinds: ["video"]
extensions: []
mime_types: []
platforms: ["RISC OS"]
developers: ["Acorn Computers"]
first_released: "<=1993"
date_basis: "sourced limit: the player `DECOMP7/DECOMPRESS` on [RISC Disc 2](https://archive.org/details/cdrom-riscos-risc-disc-2), 15 July 1993"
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

# Moving Blocks (Acorn Replay)

Three packing methods for the films of Acorn Replay that work with blocks of 4 × 4 pixels. Moving Blocks stores new blocks plain. Moving Blocks HQ and Super Moving Blocks store the differences between neighbours with short codes.

## How to recognise it

A film in the [Acorn Replay (ARMovie, RPL)](../a/acorn-replay.md) format with the number 7, 17 or 19 in the fifth line.

## Versions and variants

| Number | Name | Bits of Y | Brightness |
|---|---|---|---|
| 7 | Moving Blocks | 5 | plain |
| 17 | Moving Blocks HQ | 5 | differences with codes |
| 19 | Super Moving Blocks | 6 | differences with other codes |

## What opens it

| Program | What it does |
|---|---|
| [NihAV](https://nihav.org/) | converts the pictures of all three |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- NihAV, [`movingblocks.rs`](https://git.nihav.org/?p=nihav.git;a=blob;f=nihav-acorn/src/codecs/movingblocks.rs), [`movingblockshq.rs`](https://git.nihav.org/?p=nihav.git;a=blob;f=nihav-acorn/src/codecs/movingblockshq.rs) and [`supermovingblocks.rs`](https://git.nihav.org/?p=nihav.git;a=blob;f=nihav-acorn/src/codecs/supermovingblocks.rs): readers

## Samples

None recorded yet.

## Original software

- [RISC Disc 2](https://archive.org/details/cdrom-riscos-risc-disc-2), for RISC OS: the player of method 7 is in `_ARMOVIE/DECOMP7`
- [Acorn User CD 7](https://archive.org/details/cdrom-riscos-au-cd7), 2000, for RISC OS: method 19 with its packing program `BATCHCOMP` of 1996, in `_MOVIES/_ARMOVIE/DECOMP19`
- [Cineclips](https://archive.org/details/cdrom-riscos-cineclips), Oregan, 1995, for RISC OS: films with the players

None of them was opened for this page.

## Related formats

- [Acorn Replay (ARMovie, RPL)](../a/acorn-replay.md) is the file around it.

## Technical specification

The data are a row of bits, the lowest bit of a byte first. In numbers of several bits the lowest bit comes first too. Each picture starts at a full byte. If one byte is left at the end of the pictures of a chunk, it is only there to fill up.

The picture is cut into blocks of 4 × 4 pixels, row by row from the top. A block can be cut into four of 2 × 2: top left, top right, bottom left, bottom right. All pixels of a stored block have the same U and V. How U and V make colours is told in [Acorn Replay (ARMovie, RPL)](../a/acorn-replay.md). In Super Moving Blocks Y goes from 0 to 63.

### Moving Blocks (7)

**Block of 4 × 4:**

| Bits | Meaning |
|---|---|
| 1 | stored: 16 values Y (5 bits each, row by row), U and V (5 each) |
| 0 1 | four blocks of 2 × 2 |
| 0 0 | copied, a vector follows |

**Block of 2 × 2:** 1 stored: 4 values Y, U, V. 0 copied, a vector follows.

**Vector:** a number of 2 bits:

| Number | Next | Vector |
|---|---|---|
| 0 | | no movement |
| 2 | 3 bits | ring 1 |
| 1 | 4 bits | ring 2 |
| 3 | 6 bits | 0 to 31 ring 4, 32 to 55 ring 3, 56 to 63 own picture |

**Ring n** has all vectors (x, y) in which the number farther from 0 is n or −n. They are numbered row by row from y = −n to n, and in a row from x = −n to n. So ring 1 is (−1, −1), (0, −1), (1, −1), (−1, 0), (1, 0), (−1, 1), (0, 1), (1, 1). Ring 2 has 16 vectors, ring 3 has 24 and ring 4 has 32. The source is in the last picture, x pixels to the right and y rows down.

**Own picture:** the source is in the picture that is being made:

| | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| 4 × 4 | −2, −4 | −1, −4 | 0, −4 | 1, −4 | 2, −4 | −4, 0 | −4, −1 | −4, −2 |
| 2 × 2 | −2, −2 | −1, −2 | 0, −2 | 1, −2 | 2, −2 | −2, −1 | −2, 0 | −3, 0 |

### Moving Blocks HQ (17)

The film always has colours in YUV.

**Block of 4 × 4,** a number of 2 bits: 0 as in the last picture, 1 stored, 2 copied with a vector, 3 four blocks of 2 × 2.

**Block of 2 × 2:** bit 1 copied with a vector; bits 0 1 stored; bits 0 0 as in the last picture.

**Vector:** a number of 2 bits:

| Number | Next | Vector |
|---|---|---|
| 0 | 3 bits | ring 1 |
| 2 | 4 bits | ring 2 |
| 1 | 5 bits | 0 to 7 own picture, as above; 8 to 31 ring 3 |
| 3 | 8 bits | the rings 4 to 8 together: all vectors with x and y from −8 to 8 of which one is at least 4 or at most −4, row by row, 240 in all |

**Stored block:** U and V (5 bits each), then a code for each pixel, row by row. The code gives a difference d. The new value is (expected value + d) mod 32. The expected value is

- for the first pixel of the block the mean m of the last stored block in this picture, also of a small one; at the start of the picture it is 0
- for the others in the first row the pixel to the left
- for the others in the first column the pixel above
- else (left + above) / 2, rounded down

m is the sum of the new block's pixels divided by 16 or 4, rounded down.

**Codes** for d. In the table the bit that comes first stands at the left:

| d | Code | d | Code | d | Code | d | Code |
|---|---|---|---|---|---|---|---|
| 0 | 01 | 8 | 1010011 | 16 | 101101101 | 24 | 1010000 |
| 1 | 111 | 9 | 0000111 | 17 | 101101100 | 25 | 1011010 |
| 2 | 001 | 10 | 0000101 | 18 | 110110010 | 26 | 101010 |
| 3 | 0001 | 11 | 10110111 | 19 | 00001000 | 27 | 101100 |
| 4 | 10111 | 12 | 10100101 | 20 | 10100010 | 28 | 00000 |
| 5 | 110111 | 13 | 10100011 | 21 | 10100100 | 29 | 11010 |
| 6 | 101011 | 14 | 00001001 | 22 | 11011000 | 30 | 1100 |
| 7 | 1101101 | 15 | 110110011 | 23 | 0000110 | 31 | 100 |

### Super Moving Blocks (19)

It is the same as HQ, but Y has 6 bits: the new value is taken mod 64, and U and V keep 5 bits. There are other codes:

| d | Code | d | Code | d | Code | d | Code |
|---|---|---|---|---|---|---|---|
| 0 | 01 | 16 | 001100011 | 32 | 00001001011 | 48 | 001100100 |
| 1 | 111 | 17 | 001010111 | 33 | 00001001010 | 49 | 100000100 |
| 2 | 1011 | 18 | 001010011 | 34 | 00001000111 | 50 | 00010110 |
| 3 | 10011 | 19 | 000010011 | 35 | 00001000110 | 51 | 00101010 |
| 4 | 00111 | 20 | 1000010101 | 36 | 00101000001 | 52 | 00110000 |
| 5 | 00011 | 21 | 1000001011 | 37 | 00101000000 | 53 | 10000100 |
| 6 | 100011 | 22 | 0011001011 | 38 | 00101000010 | 54 | 0001010 |
| 7 | 001011 | 23 | 0010100101 | 39 | 00101001000 | 55 | 0011010 |
| 8 | 000011 | 24 | 0010100011 | 40 | 00110001010 | 56 | 1000000 |
| 9 | 1000011 | 25 | 10000010101 | 41 | 0000100100 | 57 | 000100 |
| 10 | 0011011 | 26 | 10000010100 | 42 | 0000100010 | 58 | 100010 |
| 11 | 0000101 | 27 | 00110001011 | 43 | 0010100010 | 59 | 00000 |
| 12 | 10000011 | 28 | 00110010101 | 44 | 0011000100 | 60 | 00100 |
| 13 | 00110011 | 29 | 00110010100 | 45 | 1000010100 | 61 | 10010 |
| 14 | 00010111 | 30 | 00101001001 | 46 | 000010000 | 62 | 1010 |
| 15 | 100001011 | 31 | 00101000011 | 47 | 001010110 | 63 | 110 |

## Open questions and notes

- The colours of the third method come from a big table in the source. It says that it was made like the one for 5 bits, with one more bit for Y.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- [`movingblocks.rs`](https://git.nihav.org/?p=nihav.git;a=blob;f=nihav-acorn/src/codecs/movingblocks.rs)
- [`movingblockshq.rs`](https://git.nihav.org/?p=nihav.git;a=blob;f=nihav-acorn/src/codecs/movingblockshq.rs)
- [`supermovingblocks.rs`](https://git.nihav.org/?p=nihav.git;a=blob;f=nihav-acorn/src/codecs/supermovingblocks.rs)
