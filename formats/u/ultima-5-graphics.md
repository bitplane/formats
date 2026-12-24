---
id: ultima-5-graphics
name: "Ultima V graphics"
also_known_as: ["Ultima V 16 and 4 pictures", "Ultima V BIT"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["16", "4", "bit", "ch"]
mime_types: []
platforms: ["DOS", "Sharp X68000"]
developers: ["Origin Systems"]
first_released: "<=1988"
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

# Ultima V graphics

The tiles, pictures, masks and letters of Ultima V: Warriors of Destiny. Each picture file comes twice on the PC, with the ending `.16` for sixteen colours and `.4` for four. Files with the ending `.BIT` have one colour, `.CH` files hold letters.

## How to recognise it

There are no signatures. `.16` and `.4` files are packed with LZW and start with the unpacked size in 4 bytes, low byte first. For the tiles that is 65,536 in `TILES.16` and 32,768 in `TILES.4`.

## Versions and variants

| File | What it holds |
|---|---|
| `TILES.16`, `TILES.4` | 512 tiles |
| other `.16`, `.4` files | several pictures, with masks in some |
| `.BIT` | pictures in one colour; `TITLE.BIT` and `BRITISH.BIT` are packed, `WD.BIT` is not |
| `IBM.CH`, `RUNES.CH` | letters |
| Sharp X68000 | `.16` files in bit planes, and `.CH` and `.DAT` files in colour |

`BRITISH.PTH` is not a picture. It is the path of a pen that writes a signature.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | shows the DOS pictures while the game runs |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Ultima V technical notes](https://www.oocities.org/nodling/ultima/text/ultima5/u5tech.txt) by nodling, 2006: the DOS files. A second text covers the [Sharp X68000](https://www.oocities.org/nodling/ultima/text/ultima5/u5_sharp_x86000.txt)
- [Ultima V for the PC](https://jtauber.github.io/game-hacking/ultima5_pc): the packing and the tiles
- ScummVM: [`image_file.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima5/gfx/image_file.cpp), [`bit_image_file.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima5/gfx/bit_image_file.cpp), [`tileset.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima5/gfx/tileset.cpp), [`charset.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima5/gfx/charset.cpp) and [`lzw.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima5/data/lzw.cpp)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Ultima IV graphics](../u/ultima-4-graphics.md): the game before
- [Ultima VI graphics](../u/ultima-6-graphics.md): the game after, with the same packing

## Technical specification

All numbers are little-endian, 2 bytes long unless noted.

### Packing

4 bytes for the unpacked size, then LZW with codes of 9 to 12 bits, low bits first. 256 starts again, 257 ends, and the first new code is 258.

### Tiles

512 tiles of 16 × 16 pixels, row by row, high bits first. With 16 colours each has 128 bytes, with 4 colours 64. There is no header after unpacking.

### Pictures (.16, .4)

The number of pictures, then the offsets. ScummVM reads two numbers of 2 bytes for each, one for the picture and one for its mask, 0 if it has none. The notes by nodling read them as one offset of 4 bytes in most files, and as pairs only in `ITEMS` and `MON…`. For offsets below 65,536 both come to the same.

A picture is width, height and rows. With 16 colours a pixel has 4 bits, and a row is filled up to 4 bytes. With 4 colours a pixel has 2 bits, and a row is filled up to a whole byte. A mask is width, height and one bit for each pixel; 1 is clear.

### One colour (.BIT)

The number of pictures, an offset for each, then width, height and rows with one bit a pixel, high bit first, filled up to a whole byte.

### Letters (.CH)

128 letters of 8 bytes, one bit a pixel.

### Sharp X68000

According to nodling's notes, `.16` files are packed in the same way. Offsets have 4 bytes, and the width is counted in bytes. Three bit planes follow each other: blue, red and green. `NPC.CH` has 256 tiles of 32 × 32 pixels with a fourth plane for what is clear. `TILES.CH` has three planes. `ITEMS.DAT` and the `MON….DAT` files have a header with the size of a plane, then four planes.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Ultima_V:_Warriors_of_Destiny> (March 1988)
- [Ultima V technical notes](https://www.oocities.org/nodling/ultima/text/ultima5/u5tech.txt)
- [Sharp X68000](https://www.oocities.org/nodling/ultima/text/ultima5/u5_sharp_x86000.txt)
- [Ultima V for the PC](https://jtauber.github.io/game-hacking/ultima5_pc)
- [`image_file.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima5/gfx/image_file.cpp)
- [`bit_image_file.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima5/gfx/bit_image_file.cpp)
- [`tileset.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima5/gfx/tileset.cpp)
- [`charset.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima5/gfx/charset.cpp)
- [`lzw.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima5/data/lzw.cpp)
