---
id: nightlong-graphics
name: "Nightlong: Union City Conspiracy graphics"
also_known_as: ["Trecision engine BM", "Trecision CR"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["bm", "cr", "fnt"]
mime_types: []
platforms: ["Windows", "Amiga"]
developers: ["Trecision", "Team17"]
first_released: "<=1998"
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

# Nightlong: Union City Conspiracy graphics

The backgrounds, icons and font of Nightlong: Union City Conspiracy, an adventure game by the Italian studio Trecision. The pictures have 15-bit colours. A file for a room holds the background and then a piece for each thing in the room that can change.

## How to recognise it

A packed file (`.cr`) starts with the bytes `0D F0 57 FA`. An unpacked one (`.bm`) has no signature. The files lie in archives named `nldata.cd0` and `nlanim.cd1` to `cd3`.

## Versions and variants

| File | What it is |
|---|---|
| room, `.cr` | packed, in the version for Windows |
| room, `.bm` | not packed, in the version for the Amiga |
| `icone.bm`, `frecc.bm`, `EndPic.bm` | only pixels, with no header |
| `nlfont.fnt` | font |

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | shows the pictures while the game runs |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found apart from ScummVM's source: [`graphics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/trecision/graphics.cpp), [`trecision.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/trecision/trecision.cpp), [`fastfile.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/trecision/fastfile.cpp) and [`struct.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/trecision/struct.cpp). One search found no other description or reader.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers are little-endian. A pixel is 2 bytes with 5 bits each for red, green and blue.

### Room

Left, top, width and height in 2 bytes each, then the pixels. After the background come the pieces for the things in the room. Their number and kind are in another file of the game. There are two kinds:

- **a full rectangle:** the same four numbers, then the pixels
- **a shape:** the four numbers, 4 bytes for the number of pixels, the pixels, 4 bytes for the size of the mask, and the mask. For each row the mask has bytes that say in turn how many pixels to skip and how many to draw, starting with skip. A row ends when the width is reached.

### Packing

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `FA57F00D` (hexadecimal) |
| 4 | 4 | unpacked size |
| 8 | | data |

If the data is not shorter than the unpacked size, it is not packed. Otherwise plain bytes are read from the front of the data. Everything else is read from its end, backwards, in numbers of 2 bytes. The first holds 16 flags, high bit first. A 0 takes the next plain byte. A 1 takes the next number from the end: the high 12 bits say how far back to copy from, and the length is 18 less the low 4 bits. When 16 flags are used up, the next number from the end holds new ones.

### Files without a header

`icone.bm` holds 121 icons of 48 × 40 pixels. `frecc.bm` has three pieces of 32 × 40 that ScummVM skips, then the left and the right arrow in the same size. `EndPic.bm` is 640 × 480.

### Font

256 entries of 3 bytes: a 2-byte offset and a byte for the width. The letters start at 768 and are 10 rows high. Each row is a list of lengths, in turn for clear, shadow and text, until the width is reached.

### Archive

The number of files in 4 bytes, then for each a name of 12 bytes and an offset of 4 bytes. A file ends where the next one starts. On the Amiga these numbers are big-endian.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Nightlong:_Union_City_Conspiracy> (Windows 1998, Amiga 2000)
- [`graphics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/trecision/graphics.cpp)
- [`trecision.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/trecision/trecision.cpp)
- [`fastfile.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/trecision/fastfile.cpp)
- [`struct.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/trecision/struct.cpp)
