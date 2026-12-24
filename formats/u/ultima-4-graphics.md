---
id: ultima-4-graphics
name: "Ultima IV graphics"
also_known_as: ["Ultima IV EGA", "Ultima IV LWZ"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["ega", "lwz", "bin", "pal"]
mime_types: []
platforms: ["DOS", "Amiga", "Atari ST", "FM Towns", "Apple II"]
developers: ["Origin Systems"]
first_released: "<=1985"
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

# Ultima IV graphics

The tiles, letters and pictures of Ultima IV: Quest of the Avatar. On the PC they have 16 colours, and full screens are packed in one of two ways. The Amiga and Atari ST versions store the same scenes in another form.

## How to recognise it

None of the files has a signature, a size or a palette. The name tells what a file is: `SHAPES.EGA` tiles, `CHARSET.EGA` letters. How a screen is packed is known only from its name, too.

## Versions and variants

| Version | Files |
|---|---|
| DOS | `.EGA`: plain tiles, screens packed with runs or LZW |
| DOS, upgraded by fans | 256 colours, with the palette `u4vga.pal` |
| Amiga, Atari ST | `.LWZ` packed, `.BIN` not packed, 16 colours in bit planes |
| FM Towns | pictures at fixed places in larger files |
| Apple II | tiles spread over the pages of memory |

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | shows the DOS pictures while the game runs, and has a reader for those of the FM Towns |
| [xu4](https://github.com/xu4-engine/u4) | an open rebuild of the game that reads the DOS files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- xu4: [`FileFormats.md`](https://github.com/xu4-engine/u4/blob/6a7ee3d0079cfdc1c8fb9ba7a3c710a957155a71/doc/FileFormats.md) for DOS and [`AmigaFileFormats.txt`](https://github.com/xu4-engine/u4/blob/6a7ee3d0079cfdc1c8fb9ba7a3c710a957155a71/doc/AmigaFileFormats.txt)
- [Ultima IV on the Atari ST](https://www.oocities.org/nodling/ultima/text/ultima4/u4atarist.txt), notes by nodling
- [Apple II tiles of Ultima IV](https://github.com/Michaelangel007/a2_u4_sprites/blob/1b346f4920e7a68e1e64bc35bda0326e2772b777/readme.md): how they lie in memory
- ScummVM: [`imageloader_u4.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima4/gfx/imageloader_u4.cpp), [`imageloader_fmtowns.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima4/gfx/imageloader_fmtowns.cpp), [`rle.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima4/filesys/rle.cpp) and [`lzw.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima4/core/lzw/lzw.cpp)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Ultima III graphics](../u/ultima-3-graphics.md) and [Ultima V graphics](../u/ultima-5-graphics.md): the games before and after

## Technical specification

### DOS

Pixels have 4 bits, high half first, with the standard colours of an EGA card.

- `SHAPES.EGA`: 256 tiles of 16 × 16 pixels, 128 bytes each
- `CHARSET.EGA`: letters of 8 × 8 pixels, 32 bytes each
- screens: 320 × 200, 32,000 bytes when unpacked

Two ways of packing are used for screens:

- **Runs**, for pictures shown in the game, such as `START`, `KEY7`, `RUNE_0` to `RUNE_5`, `STONCRCL` and the pictures of the virtues (`HONESTY`, `VALOR`, `TRUTH` and so on). The byte `02` is followed by a count and a value. Other bytes stand for themselves.
- **LZW**, for pictures of the introduction, such as `TITLE`, `TREE`, `PORTAL`, `OUTSIDE`, `INSIDE`, `WAGON`, `GYPSY`, `ABACUS` and `ANIMATE`.

The LZW is unusual. Codes always have 12 bits, high bits first. A new string, the code *c* followed by the byte *b*, does not get the next number but a place found by a rule:

1. (*b* × 16 xor *c*), the low 12 bits
2. if that is taken, take *x* = (*b* × 2 + *c*) with the bit `800` set, and of *x* × *x* the bits 6 to 17
3. if that is taken too, add `1FD` (hexadecimal) again and again until a place is free

Places below 256 are never used. After more than `CCC` (hexadecimal) new codes the table starts empty again. A place that holds the same pair already counts as free. After the table is emptied the next code is a plain byte and adds nothing.

The upgrade has one byte a pixel, and a palette of 768 bytes with 6 bits for each colour.

### Amiga and Atari ST

`.LWZ` files use the same LZW.

- **Scenes** (`FAIR`, `GYPS`, `LOOK`, `PRTL`, `TREE`, `WAGN`): 320 × 152 with 16 colours, 24,320 bytes, then a palette of 32 bytes. The four bit planes follow each other in words of 2 bytes, as in the screen memory of the Atari ST.
- **Tiles** (`U4SH.LWZ`, Amiga): a palette of 32 bytes, then 128 bytes for each tile, with 4 bytes for every 8 pixels, one for each plane.
- **`ANIM`, `BGND`, `DNGP`, `RUNI`:** 320 × 200, without a palette.
- **`CRDS`:** 4 bytes of 0, a palette of 32 bytes, 92 bytes of unknown meaning, and pixels from 128 on.

### FM Towns

Pictures have either 4 bits a pixel, or 16 bits, little-endian, with 5 bits each for green, red and blue, from high to low, and a top bit that is 0 where the picture is solid. Offsets and sizes are not in the files. ScummVM has a list of them.

### Apple II

Tiles are 14 × 16 pixels in the layout of the high-resolution screen. Each row of all tiles has a page of memory of its own, and the left and right halves lie in two banks.

## Open questions and notes

- `CRDS`: the document of xu4 gives 320 × 190 pixels and 1,600 bytes of 0 after them, nodling's gives 320 × 200.

## Sources

- Date: <https://en.wikipedia.org/wiki/Ultima_IV:_Quest_of_the_Avatar> (Apple II 1985, Atari ST and MS-DOS 1987, Amiga 1988, FM Towns 1992)
- [`FileFormats.md`](https://github.com/xu4-engine/u4/blob/6a7ee3d0079cfdc1c8fb9ba7a3c710a957155a71/doc/FileFormats.md)
- [`AmigaFileFormats.txt`](https://github.com/xu4-engine/u4/blob/6a7ee3d0079cfdc1c8fb9ba7a3c710a957155a71/doc/AmigaFileFormats.txt)
- [Ultima IV on the Atari ST](https://www.oocities.org/nodling/ultima/text/ultima4/u4atarist.txt)
- [Apple II tiles of Ultima IV](https://github.com/Michaelangel007/a2_u4_sprites/blob/1b346f4920e7a68e1e64bc35bda0326e2772b777/readme.md)
- [`imageloader_u4.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima4/gfx/imageloader_u4.cpp)
- [`imageloader_fmtowns.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima4/gfx/imageloader_fmtowns.cpp)
- [`rle.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima4/filesys/rle.cpp)
- [`lzw.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima4/core/lzw/lzw.cpp)
