---
id: 4x-movie
name: "4X Movie (4XM)"
also_known_as: ["4XM", "4X Technologies movie", "4XMV"]
kinds: ["video"]
extensions: ["4xm", "4xa"]
mime_types: []
platforms: ["Windows", "Dreamcast"]
developers: ["4X Technologies"]
first_released: "<=2002"
date_basis: "sourced limit: the year of Iron Storm, whose films the [Reverse Engineering Wiki](https://rewiki.miraheze.org/wiki/4XM_Video) names"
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

# 4X Movie (4XM)

A film format for games with 65,536 colours. Whole pictures are packed much like a JPEG file, and the pictures between are made from pieces of the last one, moved and changed in brightness.

## How to recognise it

`RIFF` at offset 0 and `4XMV` at offset 8. The raw form begins with the bytes `00 40 81 FB`.

## Versions and variants

- Version 0 and 1: another set of codes and moves for the pictures between
- Version 2: 15 bits for a pixel
- Later versions: 16 bits for a pixel
- **Raw form:** not a RIFF file, see the end

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts the films, not the raw form |
| [ScummVM](https://www.scummvm.org/) | has a reader that also knows the raw form |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`4xm.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/4xm.c) and [`4xm.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/4xm.c): reader of the file and of the pictures
- ScummVM, [`4xm_decoder.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/video/4xm_decoder.cpp) and [`4xm_utils.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/video/4xm_utils.cpp): another reader
- [4XM Video](https://rewiki.miraheze.org/wiki/4XM_Video), Reverse Engineering Wiki: some games that use it

## Samples

None recorded yet.

## Original software

- [Iron Storm, demo for Europe](https://archive.org/details/ironstormdemo2europe), 4X Studio, 2002, for Windows
- [Iron Storm, demo for the USA](https://archive.org/details/ironstormdemo2usa), 2002, for Windows; two versions
- [Iron Storm, Portuguese edition](https://archive.org/details/ironstorm-portugal-pc), 2002, for Windows
- [Alone in the Dark: The New Nightmare, demo](https://archive.org/details/AloneInTheDark4Demo), for Windows; the Reverse Engineering Wiki names the Dreamcast version of the game

None of them was opened for this page.

## Related formats

None known.

## Technical specification

From the sources of FFmpeg and ScummVM. Numbers have the low byte first.

### File

The file has parts as in other RIFF files: a name (4), a size (4) and data, filled up to an even size. `LIST` parts hold a name (4) and more parts.

| Part | In list | Meaning |
|---|---|---|
| `std_` | `HNFO` | data for each second (4), pictures in a second (4, floating point) |
| `vtrk` | `VTRK` | the pictures, 68 bytes |
| `strk` | `STRK` | a track of sound, 40 bytes |

These lists stand in the list `HEAD`. The next list is `MOVI`. In it there is a list `FRAM` for each picture, with the parts `ifrm`, `pfrm`, `cfrm`, `ifr2`, `pfr2` and `snd_`.

`vtrk`:

| Offset | Size | Meaning |
|---|---|---|
| 8 | 4 | the upper half is the version |
| 28 | 4, 4 | width, height. Both can be divided by 16 |

The other bytes are not known.

`strk`:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of the track |
| 4 | 4 | 0: plain, else ADPCM |
| 28 | 4 | channels |
| 32 | 4 | samples in a second |
| 36 | 4 | bits of a sample |

`snd_` has the number of the track (4), a size (4) and the sound.

The picture parts begin with the number of the track (4).

### Whole pictures (ifrm)

| Size | Meaning |
|---|---|
| 4 | number of the track |
| 4 | size of the values |
| that size | the values |
| 4 | size of the codes, in units of 4 bytes |
| 4 | number of codes |
| | the codes, with their table in front |

**Table.** It gives how often each of the values 0 to 255 is used. It begins with the first and last value of a range (1, 1). Then comes one byte for each value of the range. Then the next range, and so on; a first value of 0 ends the table (but not for the first range). The value 256 is always used once. The table is filled up to a multiple of 4 bytes.

From these numbers a Huffman tree is built. Take the two smallest numbers that aren't 0; of equal ones the first counts as smaller. They become the two branches of a new node, which gets the next free number (257 and up) and their sum. The smaller one is branch 0. Repeat until one is left.

**Codes** are read from numbers of 4 bytes, the highest bit first. **Values** are read byte by byte, the highest bit first.

**Squares.** The picture is made of squares of 16 × 16 pixels, from left to right and from the top down. Each has six blocks of 8 × 8: brightness top left, top right, bottom left, bottom right, then blue and red difference for the whole square. Each block is packed as in JPEG:

1. Read a code. It is the number of bits (0 to 15) of a value; read the value. As in JPEG, a value whose first bit is 0 is negative: subtract 2^bits − 1. Multiply by 16 and add the last first value. This is kept for the next block, whatever its kind; at the start it is 0
2. Read further codes. 0 ends the block. 0xF0 skips 16 places. Otherwise the upper half is the number of places to skip and the lower half the number of bits of the value

Places go in the zigzag order of JPEG. Each value is multiplied by the number at its place (in rows) in this table, which also holds the factors for the fast way of doing the transform by Arai, Agui and Nakajima:

```
16 15 13 19 24 31 28 17
17 23 25 31 36 63 45 21
18 24 27 37 52 59 49 20
16 28 34 40 60 80 51 20
18 31 48 66 68 86 56 21
19 38 56 59 64 64 48 20
27 48 55 55 56 51 35 15
20 35 34 32 31 22 15  8
```

Add 8192 to the first value of the brightness blocks, do the inverse transform of that kind in both directions and divide by 64.

With Y, B and R from the blocks (B and R count for 2 × 2 pixels):

- red = Y + R
- green = Y − (B + R) ÷ 2, rounded down
- blue = Y + 2 × B

Red goes into the upper 5 bits of the pixel, green into the next 6, blue into the lower 5. At the end there must be a code 256.

### Pictures between (pfrm)

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of the track |
| 4 | 8 | not known |
| 12 | 4 | size of the bits |
| 16 | 4 | size of the words |
| 20 | 4 | size of the bytes |
| 24 | | bits, words, bytes |

In version 0 and 1 the part begins at once with the size of the bits (2) and of the words (2). The rest are the bytes.

The bits are read from numbers of 4 bytes, the highest bit first. The picture is made of squares of 8 × 8 pixels. For each a code is read:

| Code | Meaning |
|---|---|
| 0 | copy from the last picture, moved. The move is a byte |
| 1 | divide into an upper and a lower half, with a code for each |
| 2 | divide into a left and a right half, with a code for each |
| 3 | leave as it is |
| 4 | as 0, and add a word to each pixel |
| 5 | fill with one colour, a word |
| 6 | two pixels, two words |

A pixel is a word. In code 4 the addition is done on the whole number and not for each colour.

The bits of the codes depend on the shape:

| Shape | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| both sides 2 or more | 0 | 10 | 110 | 1110 | 11110 | 11111 | |
| 4 or 8 wide, 1 high | 0 | | 10 | 110 | 1110 | 1111 | |
| 1 wide, 4 or 8 high | 0 | 10 | | 110 | 1110 | 1111 | |
| 2 × 1 or 1 × 2 | 0 | | | 10 | 110 | 1110 | 1111 |

In version 0 and 1:

| Shape | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| both sides 2 or more | 01 | 100 | 101 | 00 | 110 | 111 | |
| 4 or 8 wide, 1 high | 01 | | 10 | 00 | 110 | 111 | |
| 1 wide, 4 or 8 high | 01 | 10 | | 00 | 110 | 111 | |
| 2 × 1 or 1 × 2 | 01 | | | 00 | 10 | 110 | 111 |

**Leave as it is.** From version 2 on, the readers write nothing. They use two fields in turn, so the pixels are those of the picture before the last. In version 0 and 1 the pixels of the last picture are copied.

**Moves.** In version 0 and 1 the lower half of the byte − 8 is the move to the right, the upper half − 8 the move down. From version 2 on the byte is a place in this table of moves (right, down):

```
0,0 0,-1 -1,0 1,0 0,1 -1,-1 1,-1 -1,1 1,1 0,-2 -2,0 2,0 0,2 -1,-2 1,-2 -2,-1
2,-1 -2,1 2,1 -1,2 1,2 -2,-2 2,-2 -2,2 2,2 0,-3 -3,0 3,0 0,3 -1,-3 1,-3 -3,-1
3,-1 -3,1 3,1 -1,3 1,3 -2,-3 2,-3 -3,-2 3,-2 -3,2 3,2 -2,3 2,3 0,-4 -4,0 4,0
0,4 -1,-4 1,-4 -4,-1 4,-1 4,1 -1,4 1,4 -3,-3 -3,3 3,3 -2,-4 -4,-2 4,-2 -4,2 -2,4
2,4 -3,-4 3,-4 4,-3 -5,0 -4,3 -3,4 3,4 -1,-5 -5,-1 -5,1 -1,5 -2,-5 2,-5 5,-2 5,2
-4,-4 -4,4 -3,-5 -5,-3 -5,3 3,5 -6,0 0,6 -6,-1 -6,1 1,6 2,-6 -6,2 2,6 -5,-4 5,4
4,5 -6,-3 6,3 -7,0 -1,-7 5,-5 -7,1 -1,7 4,-6 6,4 -2,-7 -7,2 -3,-7 7,-3 3,7 6,-5
0,-8 -1,-8 -7,-4 -8,1 4,7 2,-8 -2,8 6,6 -8,3 5,-7 -5,7 8,-4 0,-9 -9,-1 1,9 7,-6
-7,6 -5,-8 -5,8 -9,3 9,-4 7,-7 8,-6 6,8 10,1 -10,2 9,-5 10,-3 -8,-7 -10,-4 6,-9 -11,0
11,1 -11,-2 -2,11 7,-9 -7,9 10,6 -4,11 8,-9 8,9 5,11 7,-10 12,-3 11,6 -9,-9 8,10 5,12
-11,7 13,2 6,-12 10,9 -11,8 -7,12 0,14 14,-2 -9,11 -6,13 -14,-4 -5,-14 5,14 -15,-1 -14,-6 3,-15
11,-11 -7,14 -5,15 8,-14 15,6 3,16 7,-15 -16,5 0,17 -16,-6 -10,14 -16,7 12,13 -16,8 -17,6 -18,3
-7,17 15,11 16,10 2,-19 3,-19 -11,-16 -18,8 -19,-6 2,-20 -17,-11 -10,-18 8,19 -21,-1 -20,7 -4,21 21,5
15,16 2,-22 -10,-20 -22,5 20,-11 -7,-22 -12,20 23,-5 13,-20 24,-2 -15,19 -11,22 16,19 23,-10 -18,-18 -9,-24
24,-10 -3,26 -23,13 -18,-20 17,21 -4,27 27,6 1,-28 -11,26 -17,-23 7,28 11,-27 29,5 -23,-19 -28,-11 -21,22
-30,7 -17,26 -27,16 13,29 19,-26 10,-31 -14,-30 20,-27 -29,18 -16,-31 -28,-22 21,-30 -25,28 26,-29 25,-32 -32,-32
```

**In several pieces (cfrm).** The part has the number of the track (4), the number of the picture (4), the whole size (4) and a piece of the data. The pieces with the same number are put together. When the whole size is reached, the result is read like a `pfrm` without its first 4 bytes.

### ifr2 and pfr2

FFmpeg reads `pfr2` like `pfrm`. For `ifr2` it has a reader that it calls guessed: each square of 16 × 16 pixels has two colours (2, 2) and 16 numbers of 2 bits (4), one for each 4 × 4 pixels, the lowest first. The colours 2 and 3 are two parts of the first and one of the second, and the other way round.

### Raw form

Only in ScummVM. The file begins with the number 0xFB814000 (4) and 0x01000000 (4). Then come width (4), height (4), 12 bytes, the pictures in a second (4, floating point), the kind of the sound (2), channels (2), samples in a second (4), 6 bytes and bits of a sample (2). From offset 0x88 on there are parts with a number (4) and a size (4) that includes these 8 bytes. Parts with 0xFB814100 are frames and hold smaller parts:

| Number | Meaning |
|---|---|
| 0xFB814210, 0xFB814211 | whole picture |
| 0xFB814220 | picture between |
| 0xFB814230 | packed sound |
| 0xFB814240 | piece of a picture between |
| 0xFB814250 | plain sound |

These pictures have 15 bits for a pixel and are packed in other ways than those above. That packing isn't described here yet; ScummVM's source has all of it.

## Open questions and notes

- FFmpeg writes 15-bit pixels for version 2 and lower, but its reader for `ifrm` always makes 16-bit pixels.
- FFmpeg takes the 15-bit pixels to have red in the lowest bits. In its guessed reader for `ifr2` red is in the highest.
- ScummVM reads only the parts for tracks with the number 0, and treats every file as version 2 or later with 16 bits for a pixel.

## Sources

- Date: no source
- FFmpeg, [`4xm.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/4xm.c): the name of the maker
- [`4xm.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/4xm.c)
- [`4xm_decoder.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/video/4xm_decoder.cpp)
- [`4xm_utils.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/video/4xm_utils.cpp)
- [4XM Video](https://rewiki.miraheze.org/wiki/4XM_Video)
