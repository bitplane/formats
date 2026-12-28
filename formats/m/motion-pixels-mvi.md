---
id: motion-pixels-mvi
name: "Motion Pixels film (MVI)"
also_known_as: ["MVI", "Motion Pixels"]
kinds: ["video"]
extensions: ["mvi"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Sirius Publishing"]
first_released: "<=1996"
date_basis: "sourced limit: the date of the player on a MovieCD"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "documentation"]
---

# Motion Pixels film (MVI)

A film format by Sirius Publishing for films on CD-ROM. A frame first names rectangles that stay as they were or get one colour. All other pixels are guessed from their neighbours, and the small differences are stored with short codes.

## How to recognise it

The first byte is 7. At offset 23 there is a number of 4 bytes that is at most 213. This is weak, since other films with the ending `.mvi` exist, such as [MVI1 and MVI2 (Ikarion)](../i/ikarion-mvi.md) and [MVI film (Archimedean Dynasty)](../a/archimedean-dynasty-mvi.md).

## Versions and variants

- FFmpeg only reads files whose first byte is 7

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`mvi.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/mvi.c), [`motionpixels.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/motionpixels.c) and [`motionpixels_tablegen.h`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/motionpixels_tablegen.h): reader

## Samples

None recorded yet.

## Original software

- [Comedy Capers](https://archive.org/details/MovieCD_ComedyCapers) (Sirius Publishing, 1997, Windows): a MovieCD with the player in the folders `MPIXELS.31` and `MPIXELS.95`
- [The Gate to the Mind's Eye](https://archive.org/details/GATEMINDSEYE-MovieCD) (1997, Windows): another MovieCD

On the first disc the film is an `.AVI` file, not `.MVI`. The older program for DOS was not found: archive.org was searched. None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 1 | version, 7 |
| 1 | 1 | kind of packing, see "size" below |
| 2 | 1 | flags, bit 1: see "rectangles" |
| 3 | 4 | number of frames |
| 7 | 4 | microseconds for each frame |
| 11 | 2 | width |
| 13 | 2 | height |
| 15 | 1 | unknown |
| 16 | 2 | samples in a second |
| 18 | 4 | size of all the sound |
| 22 | 1 | unknown |
| 23 | 4 | version of the player, at most 213 |
| 27 | 2 | unknown |
| 29 | 1 | unknown |

**Frames.** From offset 30 on, each frame has:

| Size | Meaning |
| --- | --- |
| 2 or 3 | size of the picture. 2 bytes if width × height is below 65,536, else 3 |
| n | sound |
| | picture |

The sound has 8 bits, no sign, and one channel. Its size n isn't stored but must be worked out in whole numbers, rounding down:

- s = size of all the sound × 1024 / number of frames
- at the start c = (samples in a second × 830 / s − 1) × s
- in each frame n = (c + s + 512) / 1024, but not more than what is left of the sound. Then c = c + s − n × 1024

So the first frame has much more sound than the others.

**Picture.** The data is taken as numbers of 4 bytes with the low byte first, and the bits of each are read from the highest to the lowest. If 1 to 3 bytes are left at the end, they are read as they are, byte by byte. In order:

1. If bit 1 of the flags in the head is set: two numbers of 12 bits, then as many small rectangles as each says. These stay as in the last picture.
2. Always: two numbers of 12 bits, then as many rectangles with a colour as each says.
3. The number of codes, 4 bits. 0: the picture is finished.
4. Only if the first pixel of the picture lies in no rectangle: its colour, 15 bits. It then counts as a rectangle of 1 × 1.
5. The table of codes.
6. Size, 18 bits. If the kind of packing in the head isn't 5, 18 more bits are added to it. 0: the picture is finished.
7. The differences.

**Rectangles**

| Bits | Meaning |
| --- | --- |
| see text | place of the top left pixel: y × width + x |
| 8 or 4 | width less 1 |
| 8 or 4 | height less 1 |
| 15 | only with colour: the colour |

The place has as many bits as are needed to write the number width × height. The sizes have 8 bits in the first group and 4 in the second. What goes beyond the right or bottom edge is cut off. A colour has 5 bits red, 5 bits green and 5 bits blue, red highest.

**Table of codes.** With only one code: 4 bits, its value. It then takes no bits in the data. With more:

1. The longest length, 4 bits.
2. The values of the codes, 4 bits each.
3. The tree: bit 1 is a fork, followed by its two branches, bit 0 is an end. The ends take the values in order.

In the data, bit 1 leads to the branch that came first in the tree, and bit 0 to the second.

**Colours.** The differences work on brightness y (0 to 31) and two colour numbers v and u (−32 to 31). For the picture they are turned into:

- red = (1000 × y + 701 × v) / 1000
- green = (1000 × y − 357 × v − 172 × u) / 1000
- blue = (1000 × y + 886 × u) / 1000

all with the fraction dropped and limited to 0 to 31. For the way back FFmpeg makes a table. It goes through all y from 0 to 31, in it all v from −31 to 31, and in it all u from −31 to 31. The first set of the three that gives a colour without being limited belongs to that colour. Colours that no set gives take the numbers of a neighbour with nearly the same blue.

**A difference** is (value − 7) × factor. Every one of y, v and u has its own factor, which is 1 at first. After a value of 0 or 14 it is 2 for the next difference of the same kind, else 1 again. After adding, y is limited to 0 to 31, and v and u to −32 to 31.

**Order of the pixels.** First the left column from top to bottom:

- If the pixel starts a rectangle, y, v and u are taken from its colour, and all factors go back to 1.
- Else y gets a difference, and in every fourth row (0, 4, 8 …) v and u get one too. The result is kept for this row.

Then the rows, first all even ones, then all odd ones. In a row, start with the numbers kept for its left pixel and factors of 1. Then for each pixel from the second on (from the first, if a rectangle starts there):

- If a rectangle covers it, go on after the rectangle in this row. Take y, v and u from the colour of its last pixel, and set the factors to 1.
- Else y gets a difference. In every fourth column v and u change too: in every fourth row they get differences, in the other rows they are taken over from the same column in the row of the four that was coded with v and u.

Between the fourth columns v and u stay the same.

If a rectangle covers a fourth pixel in a fourth row and one of the three rows below is not covered as far, v and u for these rows are taken from the colour of the pixel in the rectangle.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: the file list of [Comedy Capers](https://archive.org/details/MovieCD_ComedyCapers) gives 24 July 1996 for the setup program of the player
- [`mvi.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/mvi.c)
- [`motionpixels.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/motionpixels.c)
- [`motionpixels_tablegen.h`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/motionpixels_tablegen.h)
