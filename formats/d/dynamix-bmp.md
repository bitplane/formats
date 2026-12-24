---
id: dynamix-bmp
name: "Dynamix pictures (BMP, SCR)"
also_known_as: ["Dynamix BMP", "Dynamix SCR", "DGDS image", "The Incredible Machine image", "Deathtrack bitmap", "Deathtrack screen", "Deathtrack skyline"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["bmp", "scr", "blk", "map"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Dynamix"]
first_released: "<=1989"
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

# Dynamix pictures (BMP, SCR)

The sprites and full-screen pictures of games made by Dynamix, among them Deathtrack, Stellar 7, Heart of China, The Adventures of Willy Beamish, The Incredible Machine and the Johnny Castaway screen saver. The files are built from named blocks. Over the years new blocks were added for 256 colours and for better compression.

It has nothing to do with Windows [BMP](../b/bmp.md) or with Windows screen savers.

## How to recognise it

A sprite file starts with the letters `BMP:` and a screen with `SCR:`. The next 4 bytes, low byte first, are the size of the rest of the file with the highest bit set. In a sprite file, `INF:` follows at offset 8.

## Versions and variants

| Blocks | Pixels | Seen in |
|---|---|---|
| `BIN:` alone | 4 bits | Deathtrack (1989), some files of The Incredible Machine |
| `BIN:` and `VGA:` | 8 bits, in two halves | Stellar 7 and other 256-colour games |
| `MA8:` | 8 bits | some later files |
| `SCN:` and `OFF:` | 4 bits plus a base colour | Heart of China, Willy Beamish, The Incredible Machine |
| `VQT:` and `OFF:` | 8 bits | games read by ScummVM |

Deathtrack also has ten `.map` files, one for each city, with the skyline behind the road. They have no block names; see below.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) (open source) | shows the pictures of the games it can play, every kind above except Deathtrack's skylines. It names the screens of the Amiga versions but doesn't read them yet |
| [Engie File Converter](https://github.com/Nyerguds/EngieFileConverter) (open source, Windows) | reads both kinds, except `VQT:`; writes several of them |
| [re-deathtrack](https://github.com/VorticonCmdr/re-deathtrack) (open source, browser) | reads Deathtrack's bitmaps, screens and skylines. It was made with the help of AI: its commits name Claude as co-author |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

Nothing from Dynamix was found.

- ModdingWiki: [The Incredible Machine Image Format](https://moddingwiki.shikadi.net/wiki/The_Incredible_Machine_Image_Format), [RES Format (Stellar 7)](https://moddingwiki.shikadi.net/wiki/RES_Format_(Stellar_7)) with the block names and compression, [Deathtrack Bitmap Format](https://moddingwiki.shikadi.net/wiki/Deathtrack_Bitmap_Format), [Deathtrack Screen Format](https://moddingwiki.shikadi.net/wiki/Deathtrack_Screen_Format) and [Deathtrack Skyline Map Format](https://moddingwiki.shikadi.net/wiki/Deathtrack_Skyline_Map_Format)
- ScummVM: [`image.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/dgds/image.cpp) and [`decompress.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/dgds/decompress.cpp). The only one of these sources that explains `VQT:`
- Engie File Converter: [`FileFramesDynBmp.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/Dynamix/FileFramesDynBmp.cs), [`FileImgDynScr.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/Dynamix/FileImgDynScr.cs) and [`DynamixCompression.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileData/Dynamix/DynamixCompression.cs)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have their low byte first.

**Blocks.** Each block is a name of three letters and a colon, a size (4 bytes) and the data. If the highest bit of the size is set, the block holds other blocks; take the bit away to get the size.

**Sprite file:** one `BMP:` block with these inside:

| Block | Meaning |
|---|---|
| `INF:` | number of pictures (2 bytes), then all widths (2 each), then all heights (2 each) |
| `BIN:`, `VGA:`, `MA8:`, `SCN:` or `VQT:` | pixels |
| `OFF:` | start of each picture, counted from the start of the data of the `SCN:` or `VQT:` block, 4 bytes each |
| `MTX:` | only in some: width and height of a map (2 each), then the number of the picture for every square, column by column (2 each) |

**Screen:** one `SCR:` block with the pixel blocks. The picture is 320x200, unless a `DIM:` block gives width and height (2 bytes each).

**Compression.** The data of `BIN:`, `VGA:` and `MA8:` starts with the method (1 byte) and the unpacked size (4 bytes):

- 0: none.
- 1: runs. A byte from 0 to 127 means: copy that many bytes. From 129 up, take 128 away and repeat the next byte that many times. ScummVM skips a 128 by itself, with no byte after it.
- 2: LZW with codes of 9 to 12 bits, low bits first. Code 256 empties the table; the first free code is 257. The first code after a reset adds no entry, every later one does. As soon as entry 511, 1,023 or 2,047 has been added, the next code has one bit more. A full table (4,096) stays as it is until a reset. Codes come in groups of eight, and the rest of a group is skipped at a reset. The wiki counts the groups from the start. ScummVM and Engie count from the last new entry, so they skip seven codes if the table wasn't full yet.
- 3: the `lh1` method of LHA, says the wiki. Engie has a decoder for it under the name LZSS.

**Pixels.** All pictures of a file follow one another, in rows from the top.

- `BIN:` alone: 4 bits per pixel, left pixel in the high half. A Deathtrack screen is 32,000 bytes. In sprites colour 0 is clear.
- `BIN:` and `VGA:`: both have 4 bits per pixel. Those in `VGA:` are the high half of the colour number, those in `BIN:` the low half.
- `MA8:`: one byte per pixel. Engie swaps the colours 0 and 255 after unpacking; ScummVM doesn't.

**`SCN:`** Each picture starts with a byte that is added to every pixel value. Then come commands. The top two bits of a byte say what to do, and the low six bits are a number N:

| Top bits | Meaning |
|---|---|
| 00 | go one line down and N pixels back. If the command before was of this kind too and N isn't 0, go a further N x 64 pixels back instead, without a new line |
| 01 | skip N pixels, which stay clear; N = 0 ends the picture |
| 10 | repeat the next byte as a pixel N times |
| 11 | N pixels follow, 4 bits each, high half first; an odd one leaves the last half byte empty |

**`VQT:`** A stream of bits, low bits first. The picture is cut into four quarters: top left, top right, bottom left, bottom right. Four bits say, highest bit first, whether each quarter is cut again (1) or is a finished block (0). The whole picture is always cut at least once. For odd sizes the right and the lower parts get the extra pixel; a block without width or height takes no bits.

A finished block of 1x1 is just 8 bits. Any other starts with the number of its colours less one, in as many bits as the number of pixels less one needs, at most 8. Then:

- one colour: 8 bits, for the whole block
- more colours: a list of them, 8 bits each, then an index for each pixel, down the columns from left to right. The index has as many bits as the number of colours less one needs
- if listing all pixels as 8 bits is no longer than that, there is no list and the pixels follow as they are, also down the columns

If the `OFF:` block has only 2 bytes, there are no positions, and each picture starts at the next full byte after the one before.

**Colours** are not in these files. They are in `PAL:` blocks, in files ending in `.pal` or with other blocks in `PALS.BLK`; a `VGA:` block in there has 256 colours of 3 bytes, 0 to 63.

**Deathtrack skylines (`.map`).** The whole file is one piece of data with the 5-byte start for compression (method 2). Unpacked, it has 24,026 bytes: the number of strips (2 bytes, 6), the 6 widths in bytes (2 each, 160), the 6 heights (2 each, 25), then the strips at 4 bits per pixel. Side by side the six strips of 320x25 make a view of 1920x25 that goes all the way round.

## Open questions and notes

- In Deathtrack, `BITMAPS.BLK` and `PALS.BLK` have several of these pictures in one file.
- ScummVM starts to read an Amiga version, where sprite files begin with big-endian sizes and screens begin with `BASH`. It isn't finished.

## Sources

- [Wikipedia: Deathtrack](https://en.wikipedia.org/wiki/Deathtrack) (year)
- [The Incredible Machine Image Format](https://moddingwiki.shikadi.net/wiki/The_Incredible_Machine_Image_Format)
- [RES Format (Stellar 7)](https://moddingwiki.shikadi.net/wiki/RES_Format_(Stellar_7))
- [Deathtrack Bitmap Format](https://moddingwiki.shikadi.net/wiki/Deathtrack_Bitmap_Format)
- [Deathtrack Screen Format](https://moddingwiki.shikadi.net/wiki/Deathtrack_Screen_Format)
- [Deathtrack Skyline Map Format](https://moddingwiki.shikadi.net/wiki/Deathtrack_Skyline_Map_Format)
- [`image.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/dgds/image.cpp)
- [`decompress.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/dgds/decompress.cpp)
- [`FileFramesDynBmp.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/Dynamix/FileFramesDynBmp.cs)
- [`FileImgDynScr.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/Dynamix/FileImgDynScr.cs)
- [`DynamixCompression.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileData/Dynamix/DynamixCompression.cs)
