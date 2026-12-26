---
id: saga-engine-graphics
name: "SAGA engine graphics"
also_known_as: ["SAGA picture", "SAGA sprite", "ITE and IHNM resources"]
kinds: ["raster", "animation", "game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["rsc", "res"]
mime_types: []
platforms: ["DOS", "Classic Mac OS", "Amiga"]
developers: ["The Dreamers Guild"]
first_released: "<=1994"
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

# SAGA engine graphics

The graphics of Inherit the Earth (1994) and I Have No Mouth, and I Must Scream (1995), two adventures by The Dreamers Guild. Everything is in resource files without names or types. Pictures, sprite lists, animations and fonts each have a layout of their own, and three different run length schemes.

## How to recognise it

The resource file has its directory at the end: the last 8 bytes give the place and the number of entries. The directory stops right before those 8 bytes. Inside, only animations have a mark, the number 0x0044 at the start.

## Versions and variants

| Version | Differences |
|---|---|
| Inherit the Earth, MS-DOS | little-endian, 256 colours, small sprite headers |
| Inherit the Earth, Macintosh | big-endian directory, large sprite headers |
| Inherit the Earth, Amiga | big-endian, bit planes: 32 colours for older machines (ECS) and 256 for AGA |
| I Have No Mouth, and I Must Scream | large sprite headers, pictures stored bottom row first |

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays both games |
| [scummvm-tools](https://github.com/scummvm/scummvm-tools) | `unpack_saga` cuts a resource file into its entries |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`image.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/saga/image.cpp), [`sprite.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/saga/sprite.cpp), [`animation.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/saga/animation.cpp), [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/saga/font.cpp), [`isomap.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/saga/isomap.cpp), [`palanim.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/saga/palanim.cpp) and [`resource_rsc.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/saga/resource_rsc.cpp)
- ScummVM wiki: [the resource files](https://wiki.scummvm.org/index.php/SAGA/RSC), [pictures](https://wiki.scummvm.org/index.php/SAGA/Datafiles/Background_%26_Interface_Image), [their packing](https://wiki.scummvm.org/index.php/SAGA/Datafiles/SAGA_RLE1), [sprite lists](https://wiki.scummvm.org/index.php/SAGA/Datafiles/Sprite_List), [their packing](https://wiki.scummvm.org/index.php/SAGA/Datafiles/SAGA_RLE2), [animations](https://wiki.scummvm.org/index.php/SAGA/Datafiles/Animation) and [fonts](https://wiki.scummvm.org/index.php/SAGA/Datafiles/Bitmap_Font)
- scummvm-tools: [`unpack_saga.cpp`](https://github.com/scummvm/scummvm-tools/blob/bb4c90c16c7ae7b081f5acdc11f7ff00819ff9ce/engines/saga/unpack_saga.cpp)

## Samples

None recorded yet.

## Original software

Inherit the Earth and I Have No Mouth, and I Must Scream.

## Related formats

- [SAGA2 engine graphics](../s/saga2-engine-graphics.md), by the same studio

## Technical specification

Numbers are little-endian for MS-DOS and big-endian for the Amiga. On the Macintosh the directory is big-endian.

### Resource file

The last 8 bytes are the offset of the directory and the number of entries, 4 bytes each. An entry is an offset and a length, 4 bytes each.

### Picture

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 4 | not used |
| 8 | 768 | 256 colours: red, green, blue, 0 to 255 |
| 776 | | packed pixels |

The packing works on bytes. The top bits of a byte say what to do:

| Bits | Meaning |
|---|---|
| `11nnnnnn` | n plain bytes follow |
| `10nnnnnn` | the next byte, n + 3 times |
| `01nnnxxx` | copy n + 3 bytes from the unpacked data. The next byte is the distance back. |
| `0011nnnn` | n + 1 bytes of bits follow, after two colours. A 0 bit gives the first colour, a 1 bit the second, high bit first. |
| `0010nnnn` | n × 256 + the next byte: that many plain bytes follow |
| `0001nnnn` | n × 256 + the next byte: distance back. Another byte is the number of bytes to copy. |
| `0000` | end |

The unpacked data is mixed: the height is rounded up to a multiple of 4, and in each group of four rows the first four bytes are the first pixel of each of the four rows, and so on. In I Have No Mouth the bottom row comes first.

Amiga pictures have the same 8 bytes, then 32 colours (ECS, five planes) or 256 colours (AGA, eight planes) at 3 bytes each. The rows follow, each with its planes one after another, the width rounded up to 16 pixels. Some are packed with PowerPacker: after the colours comes the length of the rest in 4 bytes, then `PACK` in place of PowerPacker's usual `PP20`, and the packed data. The AGA ones then have a byte for each pixel, still in rows rounded up to 16 pixels.

### Sprite list

A 16-bit count, then an offset for each sprite: 2 bytes in the MS-DOS version of Inherit the Earth, 4 bytes in the others. At each offset:

| Field | Inherit the Earth, MS-DOS and Amiga | I Have No Mouth, Macintosh |
|---|---|---|
| x and y to add to the position | 1 byte each, signed | 2 bytes each, signed |
| width and height | 1 byte each | 2 bytes each |

The pixels follow as pairs: a byte with the number of clear pixels, a byte with the number of plain ones, and the plain ones. The runs go on from row to row until the picture is full. Colour 0 is clear. In I Have No Mouth the bottom row comes first here too.

On the Amiga the planes follow one another: four for ECS, eight for AGA. Each plane goes in columns from top to bottom, 8 pixels wide for ECS and 16 for AGA, with the same pairs of counts.

### Animation

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 0x0044, always little-endian |
| 2 | 4 | width and height of the screen |
| 6 | 2 | meaning not known |
| 8 | 1 | number of frames |
| 9 | 1 | frame to loop to, counted from 1 |
| 10 | 2 | where the frames start, big-endian, counted from offset 12. 0xFFFF means 0. ScummVM only warns if it is something else, and reads from 12. |

The frames are a list of codes, with big-endian numbers:

| Code | Meaning |
|---|---|
| 0x0F | frame starts: x, y, a byte not used, then x, y, width and height |
| 0x10 | 16-bit count, then that many plain bytes |
| 0x1F | nothing, 3 bytes skipped |
| 0x20 | 16-bit count and one byte to repeat |
| 0x2F | end of the row: the next place across (2 bytes) and down (1 or 2 bytes), both counted from the start x and y of the frame |
| 0x30 | move across by a signed 16-bit number |
| 0x3F | end of the frame |
| 0x40 + n | n + 1 plain bytes follow |
| 0x80 + n | the next byte, n + 1 times |
| 0xC0 + n | skip n + 1 pixels |

A plain byte of 0 leaves the pixel as it was. The start y takes 1 byte in the MS-DOS version of Inherit the Earth and 2 in the others. 

On the Amiga this header is little-endian too. The codes work on rows of single planes, 5 for ECS and 8 for AGA: row *y* here is row *y* ÷ planes of the picture, and the remainder is the plane, the lowest bit first. One step across is 8 pixels, the left one in the high bit.

| Code | Meaning |
|---|---|
| 0x3E | frame starts: x (1 byte), y (2 bytes), then 8 bytes not used |
| 0x3F | end of the frame |
| 0x00 + n | go to the row in the next 2 bytes, at x = n |
| 0x40 + n | n + 1 plain bytes follow |
| 0x80 + n | go to the next row, at x = n |
| 0xC0 + n | skip n bytes |

### Font

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | height |
| 2 | 2 | width |
| 4 | 2 | bytes in a row |
| 6 | 512 | place of each of the 256 characters in the row, 2 bytes each |
| 518 | 256 | width of each character |
| 774 | 256 | flags |
| 1030 | 256 | how far to move on after each character |
| 1286 | | the bits, one strip with all characters side by side, one bit a pixel |

### Palette animation

Inherit the Earth lets some colours of a scene run in a circle. The list starts with its number of entries (2 bytes). Each entry is:

| Size | Meaning |
|---|---|
| 2 | number of colours |
| 2 | number of palette places |
| 1 each | the palette places |
| 3 each | the colours: red, green, blue |

In step *s*, both counted from 0, place number *j* gets colour number (*s* + *j*), and after the last colour the first comes again. The 2-byte numbers have the byte order of the version. ScummVM doesn't use these lists in I Have No Mouth.

### Isometric tiles

Inherit the Earth draws its maps from tiles 32 pixels wide. A list gives the height, attributes, offset and terrain bits of each, 8 bytes an entry, or 10 on the Amiga where the offset has 4 bytes. The first offset divided by the size of an entry is the number of tiles. A row is a clear count, a plain count and the plain pixels, again and again. It ends with the clear count that reaches 32, which is there even if it is 0; no plain count follows it. In ScummVM tiles of up to 8 rows and of more than 64 are not drawn. The Amiga stores plain bit planes.

## Open questions and notes

- The wiki's page on animations gives the mark as "0x68" and the frame code as "0x15". ScummVM's code has 0x44 and 0x0F, which are 68 and 15 in decimal.
- The wiki gives the two counts of the sprite packing as 16-bit numbers in one place. The code reads single bytes.

## Sources

- Date: <https://wiki.scummvm.org/index.php/Inherit_the_Earth>
- Date: <https://en.wikipedia.org/wiki/I_Have_No_Mouth,_and_I_Must_Scream_%28video_game%29>
- [`image.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/saga/image.cpp)
- [`sprite.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/saga/sprite.cpp)
- [`animation.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/saga/animation.cpp)
- [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/saga/font.cpp)
- [`isomap.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/saga/isomap.cpp)
- [`resource_rsc.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/saga/resource_rsc.cpp)
- [`palanim.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/saga/palanim.cpp)
- [the resource files](https://wiki.scummvm.org/index.php/SAGA/RSC)
- [pictures](https://wiki.scummvm.org/index.php/SAGA/Datafiles/Background_%26_Interface_Image)
- [their packing](https://wiki.scummvm.org/index.php/SAGA/Datafiles/SAGA_RLE1)
- [sprite lists](https://wiki.scummvm.org/index.php/SAGA/Datafiles/Sprite_List)
- [their packing](https://wiki.scummvm.org/index.php/SAGA/Datafiles/SAGA_RLE2)
- [animations](https://wiki.scummvm.org/index.php/SAGA/Datafiles/Animation)
- [fonts](https://wiki.scummvm.org/index.php/SAGA/Datafiles/Bitmap_Font)
- [`unpack_saga.cpp`](https://github.com/scummvm/scummvm-tools/blob/bb4c90c16c7ae7b081f5acdc11f7ff00819ff9ce/engines/saga/unpack_saga.cpp)
