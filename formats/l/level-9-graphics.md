---
id: level-9-graphics
name: "Level 9 pictures"
also_known_as: ["Level 9 bitmap", "SQU"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["pic", "squ"]
mime_types: []
platforms: ["DOS", "Atari ST", "Atari STE", "Amiga", "Classic Mac OS", "Commodore 64", "BBC Micro", "Amstrad CPC", "ZX Spectrum"]
developers: ["Level 9 Computing"]
first_released: "<=1987"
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

# Level 9 pictures

Pictures of the last text adventures by Level 9 Computing, from Knight Orc (1987) and Gnome Ranger (1987) to Lancelot (1988), Ingrid's Back (1988) and Scapeghost (1989). Each computer has its own format.

## How to recognise it

No version has a mark. The file name and the size give the most help:

| Computer | Names |
|---|---|
| DOS | `1.pic`, `2.pic` ...; the title is `30.pic` |
| Atari ST, later games | `1.squ`, `2.squ` ... |
| Amiga, Macintosh, early Atari ST | the number alone, `title` |
| Commodore 64 | `pic1`, `title mpic` |
| BBC Micro | `P.Pic1`, `P.Title`, or `pic1`, `title` |
| Amstrad CPC, Spectrum +3 | `title.pic`, `1.pic`, and `allpics.pic` for the rest |

## Versions and variants

| Variant | Colours |
|---|---|
| DOS, first | 16 of the 64 EGA colours, not packed |
| DOS and Atari ST, second (`.squ`) | 16 of 512, packed |
| Atari ST, first | 16 of 512, planes |
| Amiga | 32 of 4,096, planes |
| Macintosh | black and white |
| Commodore 64, BBC Micro, Amstrad CPC, Spectrum +3 | the 16 of the Commodore 64 |

## What opens it

| Program | What it does |
|---|---|
| [Level 9 interpreter](https://github.com/DavidKinder/Level9) | plays the games and shows the pictures of all these computers; open source |
| [ScummVM](https://www.scummvm.org/) | has the same picture code |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Level 9 interpreter: [`bitmap.c`](https://github.com/DavidKinder/Level9/blob/cd6d4c8f97463ef1fd6b9c221c446efc078ab56d/bitmap.c). Long comments in it describe each format.
- ScummVM: [`bitmap.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/glk/level9/bitmap.cpp), taken from the interpreter

## Samples

None recorded yet.

## Original software

Knight Orc, Gnome Ranger, Lancelot, Ingrid's Back, Time and Magik, Scapeghost.

## Related formats

- [Magnetic Scrolls graphics](../m/magnetic-scrolls-graphics.md): pictures of another British maker of text adventures

## Technical specification

### DOS, first version

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | kind of picture |
| 1 | 1 | high byte of the file length |
| 2 | 2 | width, little-endian |
| 4 | 2 | height, little-endian |
| 6 | 16 | palette: 16 EGA colour numbers from 0 to 63 |
| 23 | | pixels, 4 bits each, high half first, rows from the top |

The comments say that the header is 22 bytes, but both readers take the pixels from byte 23. With an odd width they start row y at half byte y × width, rounded down to a whole byte, so a row can start with the last pixel of the one before. That looks like a slip. Known sizes are 320 × 135, 224 × 116 and 225 × 118.

### DOS and Atari ST, second version

Numbers are big-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | file length − 1 |
| 2 | 2 | flags |
| 4 | 32 | palette: 16 × 0x0RGB, each part 0 to 7 |
| 36 | 2 | width |
| 38 | 2 | height |
| 40 | 1 | seed pixel |
| 41 | 1 | padding |
| 42 | 256 | pixel table |
| 298 | 16 | bit count table |
| 314 | 256 | index table |
| 570 | | packed pixels |

The data ends with a 0 byte and a checksum, the sum of all bytes but the first two and itself. Some files are filled up with 0x1A to a multiple of 128.

To unpack, read the data as a stream of bits, lowest bit of each byte first. For each pixel, look at the next 8 bits:

- If they are not 0xFF, index = index table[those bits]. Drop as many bits as bit count table[index] says.
- If they are 0xFF, drop them. The next 4 bits are the index.

The new pixel is pixel table[previous pixel × 16 + index]. The seed pixel is the "previous pixel" of the first.

### Atari ST, first version

Numbers are big-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 32 | palette: 16 × 0x0RGB, each part 0 to 7 |
| 34 | 2 | row length r: a row is 2 × r bytes and 4 × r pixels |
| 38 | 2 | height |
| 40 | 2 | mask, probably for the first block of a row |
| 42 | 2 | mask of the pixels that count in the last block of a row |
| 44 | | pixels |

The pixels are in blocks of 8 bytes for 16 pixels: one 16-bit word for each of four planes, lowest bit first.

### Amiga

Numbers are big-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 64 | palette: 32 × 0x0RGB |
| 64 | 4 | width |
| 68 | 4 | height |
| 72 | | five planes, one after the other, lowest bit first; a row has width ÷ 8 bytes, rounded down |

### Macintosh

A 32-bit width and a 32-bit height, big-endian, two bytes with no known meaning, then one bit per pixel from byte 10, where 1 is white. Main pictures are 512 × 216, small ones 360 × 186.

### Commodore 64

Multicolour pictures of 160 × 200 (title) or 160 × 136. Both start with the bytes 00 20.

| Part | Title, 10,018 bytes | Picture, 6,464 bytes |
|---|---|---|
| bitmap | 2 | 2 |
| screen colours | 8002 | 5442 |
| colour memory | 9018 | 6122, two cells to a byte, high half first |
| background colour | 9003 | 6463 |

The bitmap is in cells of 8 bytes, one for each of 8 rows, 40 cells to a line of the picture. A byte has four pixels, the leftmost in the highest bits. The colours have one entry for each cell. A pair of bits is 0 for the background (the low half of the byte), 1 for the high half of the screen colour, 2 for its low half and 3 for the colour memory.

### BBC Micro, Amstrad CPC and Spectrum +3

These games keep the Commodore 64 picture and turn it into their own colours when it is shown.

- **BBC Micro:** no header or one of 10 bytes, and 32 bytes at the end that give a 2 × 2 pattern of the 8 BBC colours for each of the 16 Commodore colours: 16 bytes for the even rows, then 16 for the odd ones. In a byte, bits 7, 5, 3, 1 are the colour in even columns and bits 6, 4, 2, 0 the one in odd columns. The readers' code swaps rows and columns when it uses the pattern. Sizes are 10,048 or 10,058 bytes for a title, 6,494 or 6,504 for a picture.
- **Amstrad CPC and Spectrum +3:** the title and picture 1 have the 128-byte header of the CPC's disk system. `allpics.pic` has pictures 2 to 29 without a header, as blocks of 6,462 bytes. The parts lie like those of the Commodore 64 without its first two bytes, but the background colour is one byte earlier: at 9,000 in the title and 6,460 in a picture.

## Open questions and notes

- For `allpics.pic` the comments of both readers write the block size as 0x139E, but their code uses 6,462, which is 0x193E.
- The two readers are the same code. One web search found no description by anyone else.

## Sources

- <https://en.wikipedia.org/wiki/Level_9_Computing>
- [`bitmap.c`](https://github.com/DavidKinder/Level9/blob/cd6d4c8f97463ef1fd6b9c221c446efc078ab56d/bitmap.c)
- [`bitmap.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/glk/level9/bitmap.cpp)
