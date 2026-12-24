---
id: flipnote-studio-3d-kwz
name: "Flipnote Studio 3D (KWZ)"
also_known_as: ["KWC", "Ugoku Memochō 3D"]
kinds: ["animation"]
extensions: ["kwz", "kwc"]
mime_types: []
platforms: ["Nintendo 3DS"]
developers: ["Nintendo"]
first_released: "2013"
date_basis: "sourced limit: the year the program came out"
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

# Flipnote Studio 3D (KWZ)

Hand-drawn animations with sound from Flipnote Studio 3D, a free program for the Nintendo 3DS. A picture has three layers that lie at different depths. The program followed [Flipnote Studio](../f/flipnote-studio-ppm.md) for the DSi. The name comes from *kawazu*, an old Japanese word for frog.

## How to recognise it

The file begins with `KFH`. The fourth byte can differ.

## Versions and variants

- `.kwc`: a hand-written comment from the online gallery. It has one picture and neither a small picture nor sound
- pictures for folders on the memory card: only the blocks `KMC` and `KMI`

## What opens it

| Program | What it does |
|---|---|
| [flipnote.js](https://github.com/jaames/flipnote.js) (JavaScript) | plays the files and reads their pictures, sound and names |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Flipnote Collective: KWZ format](https://github.com/Flipnote-Collective/flipnote-studio-3d-docs/wiki/kwz-format)
- [flipnote.js: `KwzParser.ts`](https://github.com/jaames/flipnote.js/blob/58abec9ae65d3d341f5519cc5dcbed64e59ad78a/src/parsers/KwzParser.ts), source of a reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Flipnote Studio PPM](../f/flipnote-studio-ppm.md): the older format for the DSi

## Technical specification

Numbers have the low byte first. The file consists of blocks and ends with a signature of 256 bytes. A block begins with three letters, a byte whose meaning isn't known, and the length of what follows (4 bytes). Offsets below are counted from there.

**`KFH`: about the file**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | checksum (CRC-32) |
| 4 | 4, 4 | made and changed: seconds since 1 January 2000 |
| 12 | 4 | version of the program |
| 16 | 10 each | number of the first author, of the author before, and of this author |
| 46 | 22 each | their names, 11 letters in UTF-16 |
| 112 | 28 each | the names of their files |
| 196 | 2 | number of pictures |
| 198 | 2 | which picture is shown in lists |
| 200 | 2 | flags: 1 locked, 2 repeats, 4 tools, 16 made with 3D switched on |
| 202 | 1 | speed |
| 203 | 1 | hidden layers: 1, 2 and 4 for A, B and C |

Speeds 0 to 10 mean 0.2, 0.5, 1, 2, 4, 6, 8, 12, 20, 24 and 30 pictures in a second.

**`KTN`: small picture.** A checksum (4 bytes) and a JPEG picture of 80×64 pixels. The program shows only the top 60 rows.

**`KMI`: list of pictures.** 28 bytes for each:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | flags and colours |
| 4 | 2 each | length of layers A, B and C in `KMC` |
| 10 | 10 | number of the author |
| 20 | 1 each | depth of layers A, B and C: 0 is nearest, 6 is farthest |
| 23 | 1 | sounds 1 to 4 that start here, one bit each |
| 24 | 2 | mostly 0 |
| 26 | 2 | layers with a photo, one bit each |

The first number, from the lowest bit: colour of the paper (4 bits); one bit each for layers A, B and C, 0 if the layer builds on the picture before; a bit for the whole picture; then 4 bits each for the first and the second colour of A, of B and of C.

| Number | Colour |
|---|---|
| 0 | white, FFFFFF |
| 1 | black, 141414 |
| 2 | red, FF1717 |
| 3 | yellow, FFE600 |
| 4 | green, 008232 |
| 5 | blue, 06AEFF |
| 6 | clear, only for the paper |

For the 3D effect a layer is moved to the left for the left eye and to the right for the right eye, by as many pixels as its depth.

**`KMC`: the pictures.** A checksum (4 bytes), then layers A, B and C of each picture. A layer is 320 pixels wide and 240 high. It consists of tiles of 8×8 pixels, which come in larger squares of 128×128, from left to right and from the top down. Within a square the tiles go from left to right and from the top down too. Squares at the right and lower edge are cut off.

Bits are read from 2-byte numbers, beginning with the lowest bit.

*Lines.* A pixel is 0 (clear), 1 (first colour) or 2 (second colour). So there are 6561 different lines of 8 pixels, and a line can be given by its number. Written with base 3, the number has 8 digits. From the highest digit on, they are pixels 2, 1, 4, 3, 6, 5, 8 and 7, counted from the left.

*Common lines.* 32 lines have a short number of 5 bits. In hexadecimal, from 0 on:

- 0, CD0, 19A0, 2D9, 88B, 51, F3, 9
- 1B, 1, 3, 5B2, 1116, A2, 1E6, 12
- 36, 2, 6, B64, 8DC, 144, FC, 24
- 1C, 4, 334, 99C, 668, 1338, 1004, 166C

*Tiles.* Each begins with 3 bits:

| Value | What follows |
|---|---|
| 0 | a common line (5 bits), for all 8 rows |
| 1 | a line (13 bits), for all 8 rows |
| 2 | a common line (5 bits) for rows 1, 3, 5 and 7. The other rows have the same line, moved one pixel to the left; the first pixel goes to the end |
| 3 | the same with any line (13 bits) |
| 4 | 8 bits, one for each row from the lowest bit on: 1 for a common line, 0 for any line. Then the 8 lines, with 5 or 13 bits each |
| 5 | 5 bits: this tile and that many more stay as they were in the picture before |
| 6 | not used |
| 7 | 2 bits for a pattern, 1 bit for common lines, and two lines A and B |

In tiles of kind 7, if the lines are common ones, 1 is added to the pattern, and 4 becomes 0. The patterns are:

| Pattern | Rows |
|---|---|
| 0 | A B A B A B A B |
| 1 | A A B A A B A A |
| 2 | A B A A B A A B |
| 3 | A B B A B B A B |

**`KSN`: sound.** Seven numbers of 4 bytes: the speed at the time of recording, the lengths of the music and of sounds 1 to 4, and a checksum. Then come the five sounds. They have one channel and 16,364 values in a second, packed with IMA ADPCM, but with these differences:

- The step number starts at 40 and stays between 0 and 79.
- The sum stays between −2048 and 2047, and is multiplied by 16 at the end.
- If the step number is below 18, or fewer than 4 bits of the byte are left, a value has 2 bits and not 4. Bits are taken from the low end. Bit 0 adds the whole step, bit 1 is the sign, and an eighth of the step is always added. The step number then changes by −1 for an even value and by 2 for an odd one.

## Open questions and notes

- The description says once that a layer is 320 pixels high and 240 wide. Its own example has it the other way round, as above.
- Old Flipnotes for the DSi were turned into KWZ files for an online library. In some of them the sound must start with another step number, and it has 16,384 values in a second.

## Sources

- Date: <https://en.wikipedia.org/wiki/Flipnote_Studio_3D>
- [Flipnote Collective: KWZ format](https://github.com/Flipnote-Collective/flipnote-studio-3d-docs/wiki/kwz-format)
- [flipnote.js: `KwzParser.ts`](https://github.com/jaames/flipnote.js/blob/58abec9ae65d3d341f5519cc5dcbed64e59ad78a/src/parsers/KwzParser.ts)
