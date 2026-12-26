---
id: media-station-graphics
name: "Media Station pictures (CXT)"
also_known_as: ["Media Station context"]
kinds: ["raster", "game graphics, sprite or bitmap font", "animation", "document, catalogue or container"]
extensions: ["cxt"]
mime_types: []
platforms: ["Microsoft Windows", "Classic Mac OS"]
developers: ["Media Station"]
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

# Media Station pictures (CXT)

Pictures, sprites, films and letters in the multimedia titles made with the engine of Media Station, such as Disney's Animated Storybook. They are kept in context files with the ending `.CXT`, together with sound and the script of a page. A picture has 8 bits per pixel and is plain, run-length packed or packed in blocks of 4×4 pixels with two colours each.

## How to recognise it

The files of a title are `BOOT.STM`, `PROFILE._ST` and several `.CXT` files, named by number. A context is made of parts much like RIFF. Parts named `igod` describe the things in the file, and parts with a letter and a hexadecimal number, such as `a000`, hold the data. Protected cast files of Macromedia Director have the same ending.

## Versions and variants

| Packing | Method |
|---|---|
| 0 | plain |
| 1 | run-length |
| 5 | blocks of 4×4 (Color Cell Compression) |
| 6 | blocks of 4×4 with clear parts |
| 7 | plain, colour 0 is clear |

## What opens it

| Program | What it does |
|---|---|
| [MediaStation](https://github.com/npjg/MediaStation) | Python tool, takes pictures, films and sound out of a title; doesn't know packing 6 |
| [ScummVM](https://www.scummvm.org/) | shows them in the games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`bitmap.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mediastation/bitmap.cpp), [`bitmap.h`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mediastation/bitmap.h) and [`graphics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mediastation/graphics.cpp)
- MediaStation: [`Bitmap.py`](https://github.com/npjg/MediaStation/blob/7f4e761ffff130c0bd2434fc850a645ac127f792/src/MediaStation/Assets/Bitmap.py), [`BitmapRle.c`](https://github.com/npjg/MediaStation/blob/7f4e761ffff130c0bd2434fc850a645ac127f792/src/MediaStation/Assets/BitmapRle.c), [`Sprite.py`](https://github.com/npjg/MediaStation/blob/7f4e761ffff130c0bd2434fc850a645ac127f792/src/MediaStation/Assets/Sprite.py), [`BitmapSet.py`](https://github.com/npjg/MediaStation/blob/7f4e761ffff130c0bd2434fc850a645ac127f792/src/MediaStation/Assets/BitmapSet.py), [`Font.py`](https://github.com/npjg/MediaStation/blob/7f4e761ffff130c0bd2434fc850a645ac127f792/src/MediaStation/Assets/Font.py) and [`Datum.py`](https://github.com/npjg/MediaStation/blob/7f4e761ffff130c0bd2434fc850a645ac127f792/src/MediaStation/Primitives/Datum.py). The author also worked on the engine in ScummVM.

## Samples

None recorded yet.

## Original software

The titles of Media Station for Windows and Macintosh.

## Related formats

None known.

## Technical specification

### Values

The parts are lists of values. Each has a 16-bit type in front:

| Type (hex) | Value |
|---|---|
| 02 | 8 bits |
| 03, 13 | 16 bits |
| 06, 10 | 16 bits with sign |
| 04, 07 | 32 bits |
| 09, 11 | floating point, 8 bytes |
| 0A, 12 | file name, text: the length as a value of its own, then the letters |
| 0D | box: a place and a size, each a value of its own |
| 0E, 0F | two numbers, a size or a place: two values of type 10, across first |
| 1B | name of a part, 4 letters |
| 1D | polygon |
| 5AA | palette |

### Header of a picture

Four such values: where the pixels start, counted from the start of the part; size of the picture (width, height), packing, and bytes per row. The frame of a sprite has its number and its box as well; a picture in a set has its number in front; a letter of a font has its character code and two numbers that aren't explained.

### Run-length (1)

Two zero bytes may come first and are skipped. Then a count and a colour follow each other. A count of 0 means that the next byte is a command:

| Command | Meaning |
|---|---|
| 0 | end of the row |
| 1 | end of the picture |
| 2 | two bytes follow, x and y: copy x pixels from the same place of the key frame, on this row and the next y, then move right by x and down by y |
| 3 | move right and down by the next two bytes |
| 4 and more | this many plain pixels, filled up to an even number of bytes |

MediaStation reads command 2 without the two bytes: the next run, which is then x pixels of colour 0, shows the key frame. With y = 0 that comes to the same.

### Blocks (5)

The picture is cut into blocks of 4×4 pixels, from left to right and from the top. A block has 4 bytes: colour 1, colour 2, and a big-endian 16-bit pattern. The highest bit is the top left pixel. A 1 stands for colour 2, a 0 for colour 1. Blocks at the right and bottom edge have all 4 bytes too, and the pixels outside are dropped.

### Blocks with clear parts (6)

Commands of 4 bytes, each followed by its blocks:

- `FF 00 00 00` ends the picture.
- A first byte of FE hex sets the clear colour. Pixels of colour 1 aren't drawn when colour 1 is the clear colour.
- In all others the first two bytes are the number of blocks that follow. The third byte is a move down and the fourth a move right, both counted in blocks. When the third is 0, the move starts at the current place. Otherwise it starts at the left edge.

## Open questions and notes

- For the clear colour in packing 6, a comment in ScummVM names the third byte of the command, but the code takes the second.

## Sources

- Date: <https://en.wikipedia.org/wiki/Disney%27s_Animated_Storybook> (The Lion King, November 1994, with Media Station)
- [`bitmap.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mediastation/bitmap.cpp)
- [`bitmap.h`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mediastation/bitmap.h)
- [`graphics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mediastation/graphics.cpp)
- [`Bitmap.py`](https://github.com/npjg/MediaStation/blob/7f4e761ffff130c0bd2434fc850a645ac127f792/src/MediaStation/Assets/Bitmap.py)
- [`BitmapRle.c`](https://github.com/npjg/MediaStation/blob/7f4e761ffff130c0bd2434fc850a645ac127f792/src/MediaStation/Assets/BitmapRle.c)
- [`Sprite.py`](https://github.com/npjg/MediaStation/blob/7f4e761ffff130c0bd2434fc850a645ac127f792/src/MediaStation/Assets/Sprite.py)
- [`BitmapSet.py`](https://github.com/npjg/MediaStation/blob/7f4e761ffff130c0bd2434fc850a645ac127f792/src/MediaStation/Assets/BitmapSet.py)
- [`Font.py`](https://github.com/npjg/MediaStation/blob/7f4e761ffff130c0bd2434fc850a645ac127f792/src/MediaStation/Assets/Font.py)
- [`Datum.py`](https://github.com/npjg/MediaStation/blob/7f4e761ffff130c0bd2434fc850a645ac127f792/src/MediaStation/Primitives/Datum.py)
