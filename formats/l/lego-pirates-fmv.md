---
id: lego-pirates-fmv
name: "FMV film (Lego Pirates of the Caribbean)"
also_known_as: ["FMV"]
kinds: ["video"]
extensions: ["fmv"]
mime_types: []
platforms: []
developers: ["Traveller's Tales"]
first_released: "<=2011"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "platform", "samples", "specification"]
---

# FMV film (Lego Pirates of the Caribbean)

Films of the game Lego Pirates of the Caribbean. Each picture is packed much like a JPEG picture, but squares can also be moved from the last picture or filled with one colour.

## How to recognise it

The first bytes are `46 4D 56 21`, which is `FMV!`.

## Versions and variants

A remark in the reader says that the numbers for the brightness below belong to version 0x113. It holds a second set, that of the JPEG standard, and never uses it.

## What opens it

| Program | What it does |
|---|---|
| [Every File Explorer](https://github.com/Gericom/EveryFileExplorer) | plays it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Every File Explorer: [reader](https://github.com/Gericom/EveryFileExplorer/blob/f9f00d193c9608d71c9a23d9f3ab7e752f4ada2a/LegoPirates/FMV.cs)
- MultimediaWiki: [description](https://wiki.multimedia.cx/index.php?title=Lego_Pirates_of_the_Caribbean_FMV), made after it

## Samples

None recorded yet.

## Original software

Which version holds the `FMV` files is not said; the reader is part of a tool that is mostly for files of Nintendo consoles.

- [LEGO Pirates of the Caribbean](https://archive.org/details/lego-pirates-of-the-caribbean-the-video-game-europe-en-fr-de-es-it-nl-sv-no-da.-3ds), Nintendo 3DS, Europe
- [LEGO Pirates of the Caribbean](https://archive.org/details/lego-pirates-of-the-caribbean-the-video-game-feb-7-2011-debug-prototype-nintendo-ds), Nintendo DS, prototype of 7 February 2011
- [LEGO Pirates of the Caribbean](https://archive.org/details/lego-pirates-of-the-caribbean-the-video-game.-wii), Wii
- [LEGO Pirates of the Caribbean](https://store.steampowered.com/app/311770), Windows, at Steam
- [LEGO Pirates of the Caribbean](https://archive.org/details/redump_disc_80424), disc with Polish and Russian

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `FMV!` |
| 4 | 2 | version |
| 6 | 2 | size of the header |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 4 | number of blocks |
| 16 | 4 | unknown |
| 20 | 2 | frames in a second |
| 22 | 4 | flags. 4 means that there is sound |
| 26 | 4 | unknown |

With sound 10 more bytes follow: 2 unknown, samples in a second (4) and 4 unknown.

Then come blocks with 4 letters, the size of the data (4 bytes) and the data:

| Letters | Meaning |
|---|---|
| `FMVk` | whole picture |
| `FMVd` | picture that builds on the last one |
| `FMVn` | the last picture is shown again |
| `FMA` and a 0 | sound |

**Data of FMVk and FMVd**

1. size of the list of kinds (2 bytes)
2. the list of kinds, packed
3. quality, 1 to 100 (1 byte)
4. only in the first `FMVk` of the file: four Huffman tables
5. the bits for the squares

**List of kinds.** One byte for each square of 16 × 16 pixels, row by row from the top. The first byte of the packed list is a mark m. Any byte other than m stands for itself. After m comes a byte n:

| n | Meaning |
|---|---|
| 0, 1, 2 | n + 1 times the value m |
| 3–127 | the next byte n + 1 times |
| 128–255 | with the byte after it as L = (n − 128) × 256 + byte: the byte after that L + 1 times |

| Kind | Meaning |
|---|---|
| 0 | the square of the last picture stays |
| 1 | moved: two numbers of 5 bits from −16 to 15, x and y. The square comes from the last picture, x further **left** and y further **up** |
| 2 | three bytes: Y, U and V for the whole square |
| 255 | packed like JPEG |

The bits are read from the highest of each byte on. A square has 16 × 16 values for Y, and 8 × 8 each for U and V. A moved square uses x / 2 and y / 2 for U and V, rounded towards 0.

**Packed squares** have six parts of 8 × 8: four for Y (upper left, upper right, lower left, lower right), then U and V. The coding is that of JPEG: a Huffman code for the size of the first value, which is stored as the difference from the same value of the last part of the same colour, then codes for zeros and size, 0x00 for the end and 0xF0 for 16 zeros, in zigzag order. The differences start again at 0 in every frame. There are no marker bytes and no extra zeros after 0xFF.

**Huffman tables:** first values of Y, other values of Y, first values of U and V, other values of U and V. Each has 16 bytes, how many codes have 1 to 16 bits, and then the values, as in JPEG.

**Quality.** As in the JPEG library of the IJG: the factor is 5000 / quality below 50, and 200 − 2 × quality from there on. Each number of the tables below is multiplied by it, 50 is added, and the sum divided by 100 and limited to 1 to 255.

For Y, row by row:

| | | | | | | | |
|---|---|---|---|---|---|---|---|
| 16 | 16 | 16 | 16 | 17 | 18 | 21 | 24 |
| 16 | 16 | 16 | 16 | 17 | 19 | 22 | 25 |
| 16 | 16 | 17 | 18 | 20 | 22 | 25 | 29 |
| 16 | 16 | 18 | 21 | 24 | 27 | 31 | 36 |
| 17 | 17 | 20 | 24 | 30 | 35 | 41 | 47 |
| 18 | 19 | 22 | 27 | 35 | 44 | 54 | 65 |
| 21 | 22 | 25 | 31 | 41 | 54 | 70 | 88 |
| 24 | 25 | 29 | 36 | 47 | 65 | 88 | 115 |

For U and V: 17, 18, 24, 47 in the first row, then 18, 21, 26, 66, then 24, 26, 56, then 47, 66, and 99 everywhere else.

**Colours.** With Y from 0 to 1 and U and V from −0.5 to 0.5: red is Y + 1.13983 V, green Y − 0.39465 U − 0.58060 V, blue Y + 2.03211 U.

## Open questions and notes

- The reader never uses the last byte of the bits of a frame and reads zeros there. This may be a slip.
- This rests on one reader.

## Sources

- Maker: [the game at Steam](https://store.steampowered.com/app/311770)
- Date: <https://en.wikipedia.org/wiki/Lego_Pirates_of_the_Caribbean:_The_Video_Game>
- [reader](https://github.com/Gericom/EveryFileExplorer/blob/f9f00d193c9608d71c9a23d9f3ab7e752f4ada2a/LegoPirates/FMV.cs)
- [description](https://wiki.multimedia.cx/index.php?title=Lego_Pirates_of_the_Caribbean_FMV)
