---
id: lucasarts-smush
name: "LucasArts SMUSH film (ANM, SAN, SNM)"
also_known_as: ["SMUSH", "SAN", "SNM", "SANM"]
kinds: ["animation", "video"]
extensions: ["anm", "san", "snm"]
mime_types: []
platforms: ["DOS", "Windows", "Classic Mac OS"]
developers: ["LucasArts"]
first_released: "<=1993"
date_basis: "sourced limit: the year of Rebel Assault, the oldest game that the readers name"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# LucasArts SMUSH film (ANM, SAN, SNM)

Films and moving scenery in games by LucasArts, from Rebel Assault over Full Throttle, The Dig and The Curse of Monkey Island to Grim Fandango. The older files, ANM and SAN, have 256 colours and put each frame together from objects that are packed in about 20 different ways. The later ones, SNM, have pixels of 16 bits.

## How to recognise it

| First bytes | Then | Kind |
|---|---|---|
| `ANIM` | at offset 8 `AHDR` | ANM, SAN: 256 colours |
| `SANM` | at offset 8 `SHDR` | SNM: 16 bits |

The films of Grim Fandango are packed with gzip and lie in the LAB files of the game, so `SANM` is only seen after unpacking.

The fonts of the same games start with `ANIM` too, see [LucasArts NUT font](../l/lucasarts-nut-font.md).

## Versions and variants

| Version in `AHDR` | Games | Differences |
|---|---|---|
| 0, 1 | Rebel Assault | colour 0 is always black, picture of 384 × 242 |
| 2 | Rebel Assault II, Full Throttle, The Dig, The Curse of Monkey Island and others | three more numbers after the palette |

Sizes that FFmpeg knows for version 2: 424 × 260 (Rebel Assault II), 320 × 200 (Full Throttle, The Dig), 640 × 272 (Shadows of the Empire), 640 × 350 (Mysteries of the Sith) and 640 × 480.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | shows and converts both kinds |
| [ScummVM](https://www.scummvm.org/) | plays the `ANIM` films in the games it supports |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg: [reader of the file](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/smush.c) and [of the pictures](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/sanm.c). The tables of motion vectors are in the second one, `c37_mv` and `c47_mv`
- ScummVM: [player](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/scumm/smush/smush_player.cpp) and [its code for way 47](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/scumm/smush/codec47.cpp)
- MultimediaWiki: [description of the SNM kind](https://wiki.multimedia.cx/index.php?title=SANM)

## Samples

- [Grim Fandango, demo](https://archive.org/details/grim-win-demo): `grim-win-demo1-en.zip` has `.san` files in the folder `grimdemo/Movies`, such as `al_open.san`
- [Full Throttle](https://archive.org/details/msdos_Full_Throttle_1995): the ZIP file has `.SAN` files in the folder `fullt/DATA`, such as `BENFLIP.SAN`

## Original software

- [Star Wars: Rebel Assault](https://archive.org/details/star-wars-rebel-assault-1993-lucas-arts-ms-dos-cd-rom) (LucasArts, 1993, DOS)
- [Star Wars: Rebel Assault II](https://archive.org/details/star-wars-rebel-assault-ii-1995-lucas-arts-ms-dos-cd-rom) (1995, DOS)
- [Full Throttle](https://archive.org/details/msdos_Full_Throttle_1995) (LucasArts, 1995, DOS)
- [The Dig 1.00](https://archive.org/details/the_dig_usa_pc) (1995, DOS)
- [The Curse of Monkey Island](https://archive.org/details/the-curse-of-monkey-island-disc-1) (1997, Windows): both discs
- [Grim Fandango, demo](https://archive.org/details/grim-win-demo) (1998, Windows), in five languages
- [Grim Fandango 1.0](https://archive.org/details/grim-fandango-us-1998-win-1.0) (1998, Windows)
- [LucasArts demo disc for Chrysler and Plymouth](https://archive.org/details/chrysler-plymouth-lucasarts-demodisc-1) (1995): demos of Full Throttle, Rebel Assault II and The Dig

None of them was opened for this page.

## Related formats

- [LucasArts NUT font](../l/lucasarts-nut-font.md): the same container with one letter in each frame

## Technical specification

The file is made of blocks: a name of 4 letters, a size of 4 bytes with the high byte first, and the data. The size doesn't count the name and itself. A block with an odd size is followed by one more byte. The numbers inside have the low byte first unless it says otherwise.

## ANIM: 256 colours

`ANIM` holds one `AHDR` and then a block `FRME` for each frame.

**AHDR**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | version |
| 2 | 2 | number of frames |
| 4 | 2 | not used |
| 6 | 768 | palette: red, green, blue |
| 774 | 4 | version 2: frames in a second |
| 778 | 4 | version 2: size of the largest `FRME` |
| 782 | 4 | version 2: samples in a second |

There is no picture size in the file. Without a rate FFmpeg takes 15 frames in a second, and 12 if the number isn't from 1 to 70.

**Blocks in FRME**

| Name | Data |
|---|---|
| `NPAL` | 768 bytes, new palette |
| `XPAL` | palette that changes step by step, see below |
| `FOBJ` | a picture object |
| `ZFOB` | size after unpacking (4 bytes, high byte first) and an `FOBJ` packed with zlib |
| `STOR` | keep the next object |
| `FTCH` | show the kept object again |
| `IACT`, `PSAD` and others | sound and orders for the game |
| `TEXT`, `TRES` | subtitles |

**XPAL.** Two bytes are skipped, then comes a number of 2 bytes with the high byte first. With 0 or 2, 768 signed numbers of 2 bytes follow, the steps. With 2 a new palette of 768 bytes follows them. With 1 nothing else is needed: each colour value is kept times 128, the step is added, and the sum divided by 128 and limited to 0 to 255 is the new value.

**STOR and FTCH.** `FTCH` with 6 bytes has x and y at 2 and 4, 2 bytes each. With 12 bytes they are at 4 and 8, with 4 bytes each and the high byte first. In version 0 and 1 the object is kept packed and is drawn again, moved by x and y. In version 2 the finished picture is kept.

**FOBJ**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | way of packing |
| 1 | 1 | parameter |
| 2 | 2 | left, signed |
| 4 | 2 | top, signed |
| 6 | 2 | width |
| 8 | 2 | height |
| 10 | 2 | not used |
| 12 | 2 | second parameter |
| 14 | | data |

The first object of a frame clears the picture to 0, but not when its way is 37, 47 or 48. Pixels outside the picture are left out. Rows go from top to bottom.

**Ways of packing**

| Way | Data |
|---|---|
| 1, 3 | rows with runs. Each row starts with its size in bytes (2 bytes). A code byte c stands for c / 2 + 1 pixels, rounded down. If c is odd one byte follows for all of them, if it is even they follow one by one. In 1 the colour 0 leaves the pixel as it was, in 3 it is drawn |
| 2 | single points: x (2 bytes) and y (1 byte), both added to the last position, and the colour. The first is counted from left and top |
| 4, 5, 33, 34 | squares of 4 × 4 pixels, see below |
| 20 | plain pixels |
| 21 | rows: size (2 bytes), then in turn a number of pixels to skip and a number of pixels less 1 that follow. The numbers have 2 bytes. ScummVM calls 44 a variant of this way |
| 23 | rows: size (2 bytes), then in turn a number of pixels to skip and one to recolour, 1 byte each. The new colour is looked up with the old one |
| 31, 32 | like 1 and 3, but each byte is two pixels, the lower half first. The parameter is added to both |
| 37, 47, 48 | whole pictures that build on earlier ones, see below |
| 45 | smooths pixels with their neighbours, see below |

**Way 23.** In version 0 and 1 the new colour is old + parameter + 0xD0. In version 2 the second parameter tells: below 256 it is added. With 256 a table of 256 bytes comes first in the data. Above 256 the last such table is used again. All sums are cut to 8 bits.

**Way 45.** Two bytes are skipped, then come a number of 2 bytes, a byte that must be 1, and one more to skip. If the number is 0, two tables follow: a palette of 768 bytes, and pairs of number and value that fill up 32768 bytes, one colour for each RGB value with 5 bits. Then come lines: x (2 bytes, signed) and y (1 byte), both added to the last position, and the number of pixels less 1. Each pixel becomes the mean of its four neighbours, and the second table gives the colour nearest to it.

**Ways 4, 5, 33 and 34.** The squares go down the columns, the leftmost column first. Each is a byte that chooses one of 256 patterns. If the second parameter is not 0, it is the number of patterns that come first in the data, 8 bytes each: two pixels in a byte, the upper half first, and the parameter is added. Then 8 squares share a byte of bits in front of them, the highest bit first, and a 1 means a pattern from the data. This byte starts anew with each column. The patterns for a 0 are soft edges and gradients between two colours, which FFmpeg works out from the parameter (`codec4_gen_tiles` for 4 and 5, `codec33_gen_tiles` for the others). In 4 and 33 the pattern 0x80 of this set leaves the square as it was.

**Way 37.** The data starts with 16 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | kind |
| 1 | 1 | table of vectors, 0 to 2 |
| 2 | 2 | number of this frame in the scene |
| 4 | 4 | size after unpacking |
| 8 | 4 | not used |
| 12 | 1 | flags |
| 13 | 3 | not used |

There are two pictures, the new and the old one. They change places first if the frame number is odd or flag 1 is not set, but not for kinds 0 and 2.

- **Kind 0:** plain pixels. **Kind 2:** runs with the code bytes of way 1, but without rows. Both clear the old picture to 0.
- **Kinds 3 and 4:** squares of 4 × 4 pixels, row by row. A byte 0xFF is followed by 16 pixels. With flag 4, 0xFE has 4 colours for squares of 2 × 2 and 0xFD one colour for all. Any other byte points into the table of vectors (table × 256 + byte) and copies the square from the old picture, x to the right and y down. In kind 4 a byte 0 is followed by the number of further squares that stay the same.
- **Kind 1:** the same squares, but the stream of bytes is itself packed with the code bytes of way 1.

With flag 2 the colour 0 isn't drawn.

**Way 47.** The data starts with 26 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of this frame in the scene |
| 2 | 1 | kind |
| 3 | 1 | which pictures change places afterwards |
| 4 | 1 | flags. With 1 a table for mixing colours comes after the header |
| 5 | 3 | not used |
| 8 | 4 | four colours |
| 12 | 1 | background of the picture before the last |
| 13 | 1 | background of the last picture |
| 14 | 4 | size after unpacking |
| 18 | 8 | not used |

The mixing table has 0x8080 bytes: for each colour a from 0 to 255 one byte for each colour b from a to 255. The mix of b and a is the same as that of a and b.

There are three pictures: the new one, the last one and the one before. A frame 0 fills the two old ones with their backgrounds.

| Kind | Data |
|---|---|
| 0 | plain pixels |
| 1 | a quarter of the pixels, see below |
| 2 | blocks, see below. Only used if the frame number is one more than that of the last frame |
| 3 | a copy of the last picture |
| 4 | a copy of the one before the last |
| 5 | runs with the code bytes of way 1, without rows |

In kind 1 the pixels belong to the odd columns and rows. The pixels between two of them in a row are mixed with the table, then the even rows are mixed from the rows above and below. The first column repeats the second and the first row the second.

Blocks have 8 × 8 pixels and go row by row:

| Byte | Meaning |
|---|---|
| below 0xF8 | copy from the last picture, moved by a vector from the table |
| 0xF8–0xFB | one of the four colours from the header |
| 0xFC | copy from the same place of the picture before the last |
| 0xFD | number of a shape and two colours. The first is for the marked pixels |
| 0xFE | one colour for all |
| 0xFF | four blocks of half the size, each with a byte of its own. At 2 × 2 four pixels follow instead |

Afterwards, if the frame number is one more than the last one: with 1 at offset 3, the new picture becomes the last one. With 2, the last one becomes the one before, and the new one the last.

**Shapes.** There are 256 for 8 × 8 and 256 for 4 × 4. The number is 16 × a + b. A straight line goes from point a to point b, and all pixels from the line to one side of the square are marked. The points as x, y:

| | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 4 × 4 | 0,0 | 1,0 | 2,0 | 3,0 | 3,1 | 3,2 | 3,3 | 2,3 | 1,3 | 0,3 | 0,2 | 0,1 | 1,1 | 2,1 | 2,2 | 1,2 |
| 8 × 8 | 0,0 | 2,0 | 5,0 | 7,0 | 7,1 | 7,3 | 7,4 | 7,6 | 7,7 | 5,7 | 2,7 | 0,7 | 0,6 | 0,4 | 0,3 | 0,1 |

y 0 is the top row. The side that is filled:

| The points are on | Filled |
|---|---|
| left and right edge | to row 0 |
| row 0 and anything but the last row | to row 0 |
| the last row and anything but row 0 | to the last row |
| left edge and anything but the right one | to the left |
| row 0 and the last row, or the right edge and anything but the left one | to the right |
| neither at an edge | nothing |

The first line that fits counts. Points in row 0 or in the last row belong to these, even in a corner.

**Way 48.** A header like that of way 37 with the first table of vectors in a new use: the byte at 1 is always 1, but the first 256 vectors of the table for way 37 are taken. With flag 8 a mixing table as in way 47 follows. With flag 2 the colour 0 isn't drawn, as in way 37. Kinds: 0 plain, 2 runs, 3 blocks, 5 a quarter of the pixels, and 6 nothing at all. A frame with flag 0x10 is not shown itself but as a mix with the picture before it, and the frame of kind 6 after it then shows it. The two pictures change places as in way 37, but only for kind 3, and always with flag 0x10. A frame 0 clears the old picture to 0. Kind 3 is only used if the frame number is 0 or one more than the last. Blocks have 8 × 8 pixels, and their bytes are:

| Byte | Meaning |
|---|---|
| below 0xF7 | copy with a vector from the table |
| 0xF7 | 64 pixels |
| 0xF8, 0xFB, 0xFE | copy in squares of 2, 4 or 8 pixels. Each has a signed number of 2 bytes: how far to go on in the last picture, x + y × width |
| 0xF9, 0xFC | copy in squares of 2 or 4 pixels, each with a vector from the table |
| 0xFA | 16 pixels, each doubled in both directions |
| 0xFD, 0xFF | 4 pixels or 1. The others are mixed from them and from the pixels above and to the left, then all are doubled |

## SANM: 16 bits

`SHDR` comes first. Its data:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | version |
| 2 | 2 | number of frames |
| 4 | 2 | x |
| 6 | 2 | y |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 2 | kind of picture, 3 in all files seen by the writers of the description |
| 14 | 4 | time of a frame in microseconds. The game is said to use 66667 always |
| 18 | 4 | size of the largest frame |
| 22 | 1024 | palette |

Then `FLHD` with blocks inside it: `Bl16` with the size of a picture, `Wave` with the samples in a second and the number of channels (4 bytes each), and sometimes `ANNO` with a remark. The frames follow as `FRME` with a `Bl16`, a `Wave` or both.

**Bl16 in a frame**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | unknown |
| 8 | 4 | width |
| 12 | 4 | height |
| 16 | 2 | number of this frame in the scene |
| 18 | 1 | way of packing |
| 19 | 1 | which pictures change places afterwards, as in way 47 |
| 20 | 4 | unknown |
| 24 | 8 | four colours |
| 32 | 2 | background |
| 34 | 2 | unknown |
| 36 | 4 | size after unpacking |
| 40 | 512 | 256 colours |
| 552 | 8 | unknown |
| 560 | | data |

A colour has 2 bytes with the bits RRRRRGGGGGGBBBBB, low byte first. A frame 0 fills both old pictures with the background.

| Way | Data |
|---|---|
| 0 | plain pixels |
| 1 | a quarter of the pixels as in kind 1 of way 47. The pixels between them are the mean of two |
| 2 | blocks, see below |
| 3, 4 | a copy of the last picture or the one before |
| 5 | runs with the code bytes of way 1 above. They count bytes, not pixels |
| 6 | one byte for each pixel, a number in the 256 colours |
| 7 | as 1, with numbers in the 256 colours |
| 8 | as 6, but packed with runs |

The blocks are those of way 47 with other codes and the same table of vectors and shapes:

| Byte | Meaning |
|---|---|
| below 0xF5 | copy from the last picture, moved by a vector from the table |
| 0xF5 | the same with a number of 2 bytes: x + y × width |
| 0xF6 | copy from the picture before the last |
| 0xF7 | number of a shape and two numbers in the 256 colours. At 2 × 2 four such numbers |
| 0xF8 | number of a shape and two colours. At 2 × 2 four colours |
| 0xF9–0xFC | one of the four colours from the header |
| 0xFD | a number in the 256 colours |
| 0xFE | one colour |
| 0xFF | four blocks of half the size. At 2 × 2 four colours |

In pictures 762 pixels wide and wider, a vector is turned into x + y × width, cut to 16 bits with a sign, and split again. A film of Indiana Jones and the Infernal Machine needs this.

## Open questions and notes

- For `XPAL` with 2, FFmpeg starts the steps from the new palette, ScummVM from the old one.
- FFmpeg reads the way of packing as one byte and a parameter, ScummVM as one number of 2 bytes in its general code.
- FFmpeg reads the number of frames in `SHDR` with 4 bytes, the description has 2 bytes and x.
- In version 0 and 1, FFmpeg makes colour 0 black after an `XPAL` that brings a new palette.
- The frame number test for kind 2 of way 47 is the same in both readers.
- ScummVM doesn't have kind 1 of way 47, which it says only Outlaws needs. Way 48 and the SANM kind rest on FFmpeg, and the SANM kind on the description too.
- Batch files that give a Rebel Assault film to a converter alone can lack the objects that an earlier film kept with `STOR`.

## Sources

- Date: <https://en.wikipedia.org/wiki/Star_Wars:_Rebel_Assault>
- [reader of the file](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/smush.c)
- [of the pictures](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/sanm.c)
- [player](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/scumm/smush/smush_player.cpp)
- [its code for way 47](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/scumm/smush/codec47.cpp)
- [description of the SNM kind](https://wiki.multimedia.cx/index.php?title=SANM)
