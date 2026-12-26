---
id: smacker
name: "Smacker"
also_known_as: ["SMK", "Smacker video"]
kinds: ["video"]
extensions: ["smk"]
mime_types: ["video/vnd.radgamettools.smacker"]
platforms: ["DOS", "Windows", "Classic Mac OS"]
developers: ["RAD Game Tools"]
first_released: "1994"
date_basis: "sourced: year of the first release"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["official document"]
---

# Smacker

A film format with 256 colours that was used in more than two thousand games. The pictures are made of squares of 4 × 4 pixels, and everything about them is stored with four code trees that hold for the whole film.

## How to recognise it

`SMK2` or `SMK4` at the start.

## Versions and variants

- `SMK2`: one way to store full squares
- `SMK4`: three ways to store full squares
- The later format for more colours is Bink

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |
| [ScummVM](https://www.scummvm.org/) | plays it in games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`smacker.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/smacker.c) and [`smacker.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/smacker.c) of the decoder: reader
- ScummVM, [`smk_decoder.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/video/smk_decoder.cpp): another reader

## Samples

- [Deer's Revenge](https://archive.org/details/deers-revenge) (1998), a game with 234 films. They can be fetched one by one from the disc image. One was opened: `SMK2`, 164×152 dots, 21 pictures

## Original software

- [The RAD Video Tools](https://www.radgametools.com/bnkdown.htm) for Windows, from the maker. The program that packs Smacker films is part of them, says the [maker's page on Smacker](https://www.radgametools.com/smkmain.htm). They were not downloaded for this page

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `SMK2` or `SMK4` |
| 4 | 4 | width |
| 8 | 4 | height |
| 12 | 4 | number of frames |
| 16 | 4 | time of a frame, signed. Above 0: in milliseconds. Below 0: its amount in hundredths of a millisecond |
| 20 | 4 | flags. Bit 0: one more frame that leads back to the start. Bits 1 and 2: the picture is shown with double height |
| 24 | 28 | for each of 7 sound tracks the size of the largest part (4) |
| 52 | 4 | size of the trees |
| 56 | 4 | size of the tree MMAP after unpacking |
| 60 | 4 | the same for MCLR |
| 64 | 4 | the same for FULL |
| 68 | 4 | the same for TYPE |
| 72 | 28 | for each of 7 sound tracks: samples in a second (3) and flags (1) |
| 100 | 4 | not used |
| 104 | 4 × n | size of each frame. Bit 0: key picture, bit 1 has no known use. The size is the number without these two bits |
| | n | flags of each frame |
| | | trees |
| | | frames |

n is the number of frames, with the one for the ring if bit 0 of the flags is set.

**Flags of a sound track**

| Bit | Meaning |
| --- | --- |
| 7 | packed |
| 6 | the track is there |
| 5 | 16 bits, else 8 |
| 4 | two channels |
| 3 | packed as Bink sound, first kind |
| 2 | packed as Bink sound, second kind |

**Frame.** Bit 0 of its flags: it starts with a palette. Bits 1 to 7: a part of the sound tracks 0 to 6. The order is palette, sound, picture. The picture takes the rest of the frame.

**Palette.** The first byte × 4 is the size, this byte included. Then follow commands until 256 colours are done:

| First byte b | Meaning |
| --- | --- |
| 0x80–0xFF | (b & 0x7F) + 1 colours stay |
| 0x40–0x7F | (b & 0x3F) + 1 colours are copied from the old palette, starting at the colour named by the next byte |
| 0x00–0x3F | a new colour: b is red, then green and blue. 6 bits each |

A value v of 6 bits is stretched to 8 bits as v × 4 + v / 16.

**Sound part.** Its size (4, these bytes included), if packed the size after unpacking (4), and the data.

**Bits.** In the trees, the pictures and the packed sound the lowest bit of a byte comes first, and in a number of more bits the lowest one too.

**Small tree.** It gives bytes:

1. A bit: 0 means there is no tree, it always gives 0.
2. The tree: a bit 1 is a fork, followed by the branch for bit 0 and the branch for bit 1. A bit 0 is an end, followed by 8 bits, its value.
3. One bit that isn't used.

**Large tree.** It gives numbers of 16 bits:

1. A bit: 0 means there is no tree, it always gives 0.
2. A small tree for the low byte and one for the high byte.
3. Three numbers of 16 bits, the marks.
4. The tree, with forks and ends as above, but the value of an end is read with the two small trees, low byte first.
5. One bit that isn't used.

An end whose value is equal to one of the marks is a place of memory: end 1, 2 or 3. They hold the last three different numbers given by the tree, and are set to 0 at the start of each picture. After each number v from the tree: if v is not the same as what end 1 holds, end 3 takes over from end 2, end 2 from end 1, and end 1 gets v.

The four large trees lie one after the other: MMAP, MCLR, FULL, TYPE.

**Picture.** The squares of 4 × 4 pixels go from left to right and from top to bottom. A picture is a chain of numbers t from the tree TYPE:

| Bits of t | Meaning |
| --- | --- |
| 0–1 | kind |
| 2–7 | how many squares: 0 to 58 stand for 1 to 59, and 59 to 63 for 128, 256, 512, 1024 and 2048 |
| 8–15 | colour for kind 3 |

| Kind | For each square |
| --- | --- |
| 0 | a number from MCLR with two colours, then one from MMAP with 16 bits, the lowest for the top left pixel, row by row. Bit 0: the low byte of the colours, bit 1: the high byte |
| 1 | full, see below |
| 2 | stays as in the last picture |
| 3 | one colour, from t |

**Kind 1.** In `SMK2` each square has 8 numbers from FULL, two for each row: first the one for the two pixels at the right, then the one for the two at the left. The low byte is the left pixel of the two.

In `SMK4` one or two bits come first, after t, for all squares of this t:

| Bits | Meaning |
| --- | --- |
| 0, 0 | as in `SMK2` |
| 1 | 2 numbers, the first for the upper half, the second for the lower half. The low byte is the colour of the 2 × 2 pixels at the left, the high byte of those at the right |
| 0, 1 | 4 numbers. The first two are a row, right half first, which is used for rows 0 and 1. The other two are for rows 2 and 3 |

**Packed sound**

1. A bit, 0: no sound in this part.
2. A bit, 1: two channels. A bit, 1: 16 bits.
3. Small trees: one for each byte of a sample, first those of the left channel, with 16 bits low byte first.
4. The first sample of each channel, the right one before the left. With 16 bits the high byte comes first.
5. For each sample a difference that is read with its trees and added to the last sample of the channel. The sums aren't limited but run over.

## Open questions and notes

- ScummVM forgets the double height in the second way of kind 1.
- The two kinds of Bink sound aren't described here.

## Sources

- Date: <https://en.wikipedia.org/wiki/Smacker_video>
- [`smacker.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/smacker.c)
- [`smacker.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/smacker.c)
- [`smk_decoder.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/video/smk_decoder.cpp)
- [Maker's page on Smacker](https://www.radgametools.com/smkmain.htm)
