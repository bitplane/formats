---
id: elder-scrolls-img
name: "IMG picture (The Elder Scrolls)"
also_known_as: ["Arena IMG", "Daggerfall IMG"]
kinds: ["raster", "game graphics, sprite or bitmap font", "texture"]
extensions: ["img"]
mime_types: []
platforms: ["DOS"]
developers: ["Bethesda Softworks"]
first_released: "<=1994"
date_basis: "sourced limit: the year of The Elder Scrolls: Arena"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
---

# IMG picture (The Elder Scrolls)

Single pictures with 256 colours from the first two games of The Elder Scrolls: Arena (1994) and Daggerfall (1996). Backgrounds, parts of the control panel and, in Arena, walls are stored this way. Most files have a header of 12 bytes. Others are bare pixels, and a program has to know their size.

## How to recognise it

There is no signature. A file with a header has the size of its pixel data at offset 10. A palette of 768 bytes may follow the data.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| Arena | three ways of packing or none; a flag says that a palette follows | [OpenTESArena](https://github.com/afritz1/OpenTESArena/blob/db340fcd27dd3725d924606015a5923f7391a94b/OpenTESArena/src/Assets/IMGFile.cpp) |
| Arena, walls | 4,096 bytes without a header: 64 × 64 pixels | the same |
| Daggerfall | not packed, or with run lengths | [DFUtils](https://github.com/uesp/dfutils/blob/5ba30e7bf800ee6dcfb78508542ae0a63dc11d34/Common/dfimg.cpp) |
| no header, both games | the size comes from the name or the length of the file | [Daggerfall Unity](https://github.com/Interkarma/daggerfall-unity/blob/509126a07fef1810df23238afc29442627b01064/Assets/Scripts/API/ImgFile.cs), OpenTESArena |

## What opens it

| Program | What it does |
|---|---|
| [OpenTESArena](https://github.com/afritz1/OpenTESArena) | a new engine for Arena; reads plain files and the packings 4 and 8 |
| [Daggerfall Unity](https://github.com/Interkarma/daggerfall-unity) | a new engine for Daggerfall; reads plain files |
| [DFUtils](https://github.com/uesp/dfutils) | older tools for Daggerfall; also unpacks run lengths |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- OpenTESArena, [`IMGFile.cpp`](https://github.com/afritz1/OpenTESArena/blob/db340fcd27dd3725d924606015a5923f7391a94b/OpenTESArena/src/Assets/IMGFile.cpp) and [`Compression.h`](https://github.com/afritz1/OpenTESArena/blob/db340fcd27dd3725d924606015a5923f7391a94b/OpenTESArena/src/Assets/Compression.h): the header, the palette and the two packings of Arena
- Daggerfall Unity, [`ImgFile.cs`](https://github.com/Interkarma/daggerfall-unity/blob/509126a07fef1810df23238afc29442627b01064/Assets/Scripts/API/ImgFile.cs) and [`BaseImageFile.cs`](https://github.com/Interkarma/daggerfall-unity/blob/509126a07fef1810df23238afc29442627b01064/Assets/Scripts/API/BaseImageFile.cs): the header, and a list of sizes for files without one
- DFUtils, [`dfimg.cpp`](https://github.com/uesp/dfutils/blob/5ba30e7bf800ee6dcfb78508542ae0a63dc11d34/Common/dfimg.cpp) and [`dfimg.h`](https://github.com/uesp/dfutils/blob/5ba30e7bf800ee6dcfb78508542ae0a63dc11d34/Common/dfimg.h): a second reader for Daggerfall

## Samples

- [Demo of Arena](https://archive.org/details/TheElderScrollsArena_1020): `A00.IMG` to `A06.IMG` and `TITLE.IMG`
- [Demo of Daggerfall](https://archive.org/details/TheElderScrollsDaggerfall_1020): `ARENA2/AMAP00I0.IMG` and `BANK00I0.IMG`

## Original software

- [The Elder Scrolls: Arena, demo](https://archive.org/details/TheElderScrollsArena_1020), Bethesda Softworks, 1994, for DOS
- [The Elder Scrolls: Arena 1.06](https://archive.org/details/arena-106), the floppy version that the maker gives away, for DOS
- [The Elder Scrolls: Arena](https://archive.org/details/TheElderScrollsChapterOneArenaUSA), the CD-ROM
- [The Elder Scrolls II: Daggerfall, demo](https://archive.org/details/TheElderScrollsDaggerfall_1020), 1996, for DOS
- [The Elder Scrolls II: Daggerfall](https://archive.org/details/daggerfall_202001), 1996, for DOS

## Related formats

- [CIF pictures (The Elder Scrolls)](../e/elder-scrolls-cif.md): several of these pictures one after the other
- [RCI pictures (The Elder Scrolls)](../e/elder-scrolls-rci.md): several pictures without headers
- [Daggerfall texture (TEXTURE.nnn)](../d/daggerfall-texture.md): the textures of Daggerfall
- [Daggerfall palettes (PAL, COL)](../d/daggerfall-palette.md): the palette files

## Technical specification

Numbers have two bytes, low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | x offset |
| 2 | 2 | y offset |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 2 | flags: the low byte is the packing; `0100` says that a palette follows |
| 10 | 2 | size of the pixel data |
| 12 | | the pixel data |

The unpacked picture has one byte for each pixel, row by row from the top left.

**Packing 0.** The pixels are stored as they are.

**Packing 2, run lengths.** A byte from 0 to 127 means that this number + 1 plain bytes follow. A byte from 128 on means that the next byte is repeated, (byte − 127) times. A run may go on in the next row.

**Packing 4, LZSS.** The window has 4,096 bytes and is filled with `20`. Writing starts at place 0. A flag byte comes first; its bits are used from the lowest. A 1 stands for one plain byte. A 0 stands for two bytes: the length is the low half of the second byte + 3, and the place in the window is the first byte + 256 × the high half of the second byte, + 18. This is the usual LZSS that starts writing at 4,078, with the places counted from there. The copied bytes are written to the window too.

**Packing 8, LZSS with adaptive Huffman codes.** Two bytes with the unpacked size come first. OpenTESArena skips them. The bits are read from the highest one. A Huffman tree with 314 leaves is used:

- At the start each leaf has the count 1. After each code the counts on its way to the root go up by one, and the tree is put in order again. OpenTESArena never halves the counts.
- Codes 0 to 255 are plain bytes. Codes 256 to 313 are copies of 3 to 60 bytes (code − 253).
- After a copy code comes the distance. The next 8 bits are looked up in two fixed tables. One gives the upper 6 bits of the distance, the other tells how many more bits follow for the lower 6. Distance 0 is the byte just written.
- The window has 4,096 bytes and is filled with `20`.

**Palette.** 256 colours of three bytes, red, green, blue, each from 0 to 63. It comes directly after the pixel data. In OpenTESArena colour 0 is transparent. Daggerfall Unity doesn't look at the flag but has a list of six file names with a palette. Other files use a palette file of the game, for Daggerfall mostly `ART_PAL.COL`.

**Files without a header in Daggerfall.** The length of the file tells the size of the picture:

| Bytes | Pixels | Bytes | Pixels |
|---|---|---|---|
| 44 | 22 × 22 | 3,938 | 179 × 22 |
| 289 | 17 × 17 | 4,280 | 107 × 40 |
| 441 | 49 × 9 | 4,508 | 322 × 14 |
| 512 | 32 × 16 | 20,480 | 320 × 64 |
| 720 | 9 × 80 | 26,496 | 184 × 144 |
| 990 | 45 × 22 | 64,000 | 320 × 200 |
| 1,720 | 43 × 40 | 64,768 | 320 × 200 and a palette |
| 2,140 | 107 × 20 | 68,800 | 320 × 215 |
| 2,916 | 81 × 36 | 112,128 | 512 × 219 |
| 3,200 | 40 × 80 | | |

For Arena, OpenTESArena has a list of 15 file names with their sizes.

## Open questions and notes

- The table is Daggerfall Unity's. DFUtils has no 44, 289, 441, 512 and 4,508, and it takes 26,496 bytes as 207 × 128 pixels. 22 × 22 pixels need 484 bytes, so the first line of the table can't be right as it stands.
- DFUtils unpacks run lengths if the number at 8 is 2 or if the data size isn't width × height. Daggerfall Unity takes all `.img` files as plain.
- Daggerfall Unity names three `.img` files of the game that it can't read.
- The Elder Scrolls wiki (UESP) also describes the format (not checked: the site refuses automated readers).

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Elder_Scrolls:_Arena>
- [`IMGFile.cpp`](https://github.com/afritz1/OpenTESArena/blob/db340fcd27dd3725d924606015a5923f7391a94b/OpenTESArena/src/Assets/IMGFile.cpp)
- [`Compression.h`](https://github.com/afritz1/OpenTESArena/blob/db340fcd27dd3725d924606015a5923f7391a94b/OpenTESArena/src/Assets/Compression.h)
- [`ImgFile.cs`](https://github.com/Interkarma/daggerfall-unity/blob/509126a07fef1810df23238afc29442627b01064/Assets/Scripts/API/ImgFile.cs)
- [`BaseImageFile.cs`](https://github.com/Interkarma/daggerfall-unity/blob/509126a07fef1810df23238afc29442627b01064/Assets/Scripts/API/BaseImageFile.cs)
- [`dfimg.cpp`](https://github.com/uesp/dfutils/blob/5ba30e7bf800ee6dcfb78508542ae0a63dc11d34/Common/dfimg.cpp)
- [`dfimg.h`](https://github.com/uesp/dfutils/blob/5ba30e7bf800ee6dcfb78508542ae0a63dc11d34/Common/dfimg.h)
