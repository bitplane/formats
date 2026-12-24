---
id: toonstruck-graphics
name: "Toonstruck graphics"
also_known_as: ["Toonstruck CPS", "Toonstruck CAF", "KevinAguilar animation"]
kinds: ["raster", "animation", "game graphics, sprite or bitmap font"]
extensions: ["cps", "caf", "pak"]
mime_types: []
platforms: ["DOS"]
developers: ["Burst Studios"]
first_released: "<=1996"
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

# Toonstruck graphics

The backgrounds and animations of Toonstruck, an adventure game by Burst Studios for Virgin. The backgrounds end in `.CPS` and are 640 or 1280 pixels wide. The animations end in `.CAF`.

## How to recognise it

A `.CPS` file starts with `LZSS`, `SPCN` or `RNC`. A `.CAF` file starts with the name `KevinAguilar`. The ending `.CPS` is also used by [Westwood's pictures](../w/westwood-cps.md), which have no letters at the start.

## Versions and variants

| First letters of a `.CPS` | Packing | Palette |
|---|---|---|
| `LZSS` | LZSS with a window of 4,096 bytes | after the pixels |
| `SPCN` | a byte code much like Westwood's | in the header |
| `RNC` | Rob Northen's packer, kind 1 or 2 | none |

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | shows the pictures while the game runs |
| [ToonStruck-Extractor](https://github.com/BWRomanRus/ToonStruck-Extractor) | takes backgrounds, animations and sounds out of the game files; free, but without its source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`picture.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/toon/picture.cpp), [`anim.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/toon/anim.cpp), [`tools.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/toon/tools.cpp), [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/toon/font.cpp) and [`resource.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/toon/resource.cpp)
- decaf, a set of Python scripts: [`toonpak.py`](https://github.com/adventurebrew/decaf/blob/e8c67f614c4474420ae7bf0472a3da01fd76cf8b/toonpak.py) for the archive and [`lzss.py`](https://github.com/adventurebrew/decaf/blob/e8c67f614c4474420ae7bf0472a3da01fd76cf8b/lzss.py) for the packing

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

All numbers are little-endian, 4 bytes long, except where noted. Pixels have 256 colours. Palettes are red, green and blue with 6 bits each.

### Background (CPS)

- **LZSS:** the unpacked size at 4, packed data from 8. The unpacked size modulo 2,048 is the length of the palette, which lies after the pixels.
- **SPCN:** the unpacked size at 10, the length of the palette at 14 (2 bytes), the palette from 16, then the packed data.
- **RNC:** the unpacked size at 4, high byte first.

The size of the picture isn't stored. It is 640 × 400, or 1280 × 400 if the unpacked size is more than 640 × 400 + 768. A palette of 128 colours is put at colour 1.

The same kind of file also holds the mask of a scene. If the low 5 bits of a pixel are not 0, a figure can walk there. The top 3 bits are used for depth.

### Packing

**LZSS:** a byte holds 8 flags, low bit first. 0 stands for a plain byte. 1 stands for 2 bytes, low byte first: the high 4 bits plus 3 are the length, and 4,096 less the low 12 bits is how far back to copy from.

**SPCN**, by the first byte (the first byte of all is skipped if it is below `80`):

| Byte | Meaning |
|---|---|
| below `80` | copy bits 4–6 plus 3 bytes; the low 4 bits and the next byte say how far back |
| `80`–`BF` | as many plain bytes as the low 6 bits say |
| `C0`–`FD` | copy low 6 bits plus 3 bytes; the next 2 bytes say how far back |
| `FE` | 2 bytes for a length, then one byte to repeat |
| `FF` | 2 bytes for a length, 2 bytes for how far back to copy from |

### Animation (CAF)

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | `KevinAguilar` |
| 16 | 4 | size of the header in front of each frame |
| 20 | 4 | unpacked size of all frames |
| 24 | 4 | packed size |
| 28 | 4 | number of frames |
| 32 | 16 | rectangle: left, top, right, bottom |
| 56 | 4 | number of palette entries |
| 60 | 4 | frames in a second |
| 64 | 4 | size of the palette in bytes |
| 68 | | palette, then the frames |

What is at 48 and 52 is not known. If the packed size is smaller than the unpacked one, all frames together are packed with LZSS.

A frame starts with the number `12345678` (hexadecimal), then the number of an older frame to use instead, or −1, the packed size, the unpacked size and a rectangle. The pixels follow after the size given at 16, packed with LZSS on their own if the packed size is smaller. 0 is clear. Fonts are animations too, with a frame for each letter.

### Font of the demo

The demo has another kind of font file. The numbers have 2 bytes here, and places count from the start of the file.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | size of the file |
| 2 | 2 | not used by ScummVM |
| 4 | 2 | place of the general data: 3 bytes not used, number of letters, greatest width, height of the font (1 byte each) |
| 6 | 2 | place of a table with the place of each letter (2 bytes each) |
| 8 | 2 | place of the widths, 1 byte for each letter |
| 10 | 2 | place of the pixels of the first letter |
| 12 | 2 | place of the heights, 2 bytes for each letter: empty rows at the top, then rows of pixels |

A pixel has 4 bits, the lower half of a byte first, and each row begins with a new byte. 0 is clear. ScummVM draws only the values 1 to 3 and picks their colours itself.

### Archive (PAK)

For each file a 4-byte offset and the name, ended by a 0 byte. An empty name ends the list.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Toonstruck> (30 October 1996)
- [`picture.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/toon/picture.cpp)
- [`anim.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/toon/anim.cpp)
- [`tools.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/toon/tools.cpp)
- [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/toon/font.cpp)
- [`resource.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/toon/resource.cpp)
- [`toonpak.py`](https://github.com/adventurebrew/decaf/blob/e8c67f614c4474420ae7bf0472a3da01fd76cf8b/toonpak.py)
- [`lzss.py`](https://github.com/adventurebrew/decaf/blob/e8c67f614c4474420ae7bf0472a3da01fd76cf8b/lzss.py)
