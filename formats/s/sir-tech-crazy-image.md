---
id: sir-tech-crazy-image
name: "Sir-Tech's Crazy Image (STCI)"
also_known_as: ["STI"]
kinds: ["raster", "game graphics, sprite or bitmap font", "animation"]
extensions: ["sti"]
mime_types: []
platforms: ["Windows"]
developers: ["Sir-Tech Canada"]
first_released: "<=1999"
date_basis: "sourced limit: the year of the first game known to use it"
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

# Sir-Tech's Crazy Image (STCI)

The picture format of the games Jagged Alliance 2 and Wizardry 8. A file holds either one picture with 16 bits for each pixel, or one or more pictures with 256 colours whose clear parts are packed. Extra data tells the game how to use a picture as a piece of ground, a wall or an animation.

## How to recognise it

The file starts with the letters `STCI`. The byte at offset 44 is 8 or 16, the number of bits for each pixel.

## Versions and variants

| Version | Flags | What is in it |
|---|---|---|
| 16 bits | 4 | one picture, not packed; used for loading screens |
| 256 colours | 0x28 | palette, one or more pictures packed with ETRLE |
| 256 colours, animated | 0x29 | the same, with extra data |

The flags in this table are the ones that the wiki of the 1.13 version of the game has seen.

## What opens it

| Program | What it does |
|---|---|
| [JA2 Stracciatella](https://github.com/ja2-stracciatella/ja2-stracciatella) | an open version of Jagged Alliance 2 that reads the files. Some of its commits are marked as written with an AI helper |
| [JA2 Open Toolset](https://github.com/ja2-stracciatella/ja2-open-toolset) | Python tools that read and write them |
| [Wizardry8Editor](https://github.com/anonidiot/Wizardry8Editor) | reads the pictures of Wizardry 8 |
| [STI manager](https://github.com/tais/sti-manager) | a viewer and editor. Its README says that it was built with the help of a language model |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`ImgFmt.h`](https://github.com/ja2-stracciatella/ja2-stracciatella/blob/761db5735901ba1d9d72fbb9b209b63128da6014/src/sgp/ImgFmt.h) and [`STCI.cc`](https://github.com/ja2-stracciatella/ja2-stracciatella/blob/761db5735901ba1d9d72fbb9b209b63128da6014/src/sgp/STCI.cc) of JA2 Stracciatella: the header and the reader
- [`Sti.py`](https://github.com/ja2-stracciatella/ja2-open-toolset/blob/ebe72d711438ea8620721c4184bc502c3ba4eccd/ja2py/fileformats/Sti.py) and [`ETRLE.py`](https://github.com/ja2-stracciatella/ja2-open-toolset/blob/ebe72d711438ea8620721c4184bc502c3ba4eccd/ja2py/fileformats/ETRLE.py) of JA2 Open Toolset: reader, writer and extra data
- [`STI.cpp`](https://github.com/anonidiot/Wizardry8Editor/blob/4d451e8e31106cc5d6ad86b69a00b0d2a3c26c01/src/STI.cpp) of Wizardry8Editor: the reader for Wizardry 8
- [STCI format description](http://ja2v113.pbworks.com/w/page/4218367/STCI%20%28STI%29%20format%20description) in the JA2 v1.13 wiki: header, packing and the values that were seen

## Samples

None recorded yet.

## Original software

- [Jagged Alliance 2, demo](https://archive.org/details/JaggedAlliance2_1020), Windows; its files are of August 1998
- [Jagged Alliance 2, demo 1.0.04](https://archive.org/details/jagged-alliance-2-demo-de-1.0.04), in German
- [Wizardry 8, demo](https://archive.org/details/Wiz8b), Windows, 2001
- [Jagged Alliance 2](https://archive.org/details/ja-2-inst), Windows, 1999, the full game in the European edition

The pictures are inside packed files.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The header has 64 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `STCI` |
| 4 | 4 | size of the pixels before packing |
| 8 | 4 | size of the pixels in the file |
| 12 | 4 | number of the clear colour, always 0 |
| 16 | 4 | flags: 1 clear colour, 2 opacity, 4 colour in the pixels, 8 palette, 0x10 packed with ZLIB, 0x20 packed with ETRLE |
| 20 | 2 | height |
| 22 | 2 | width |
| 24 | 20 | depends on the kind, see below |
| 44 | 1 | bits for each pixel |
| 45 | 3 | unused |
| 48 | 4 | size of the extra data |
| 52 | 12 | unused |

The part at offset 24, if the colour is in the pixels:

| Offset | Size | Meaning |
|---|---|---|
| 24 | 4 each | masks for red, green, blue and opacity |
| 40 | 1 each | number of bits for red, green, blue and opacity |

The same part, if there is a palette:

| Offset | Size | Meaning |
|---|---|---|
| 24 | 4 | number of colours, 256 |
| 28 | 2 | number of pictures |
| 30 | 1 each | bits for red, green and blue in the palette, 8 each |
| 33 | 11 | unused |

### 16 bits

The pixels follow the header, from the top left, row after row. Each is a 2-byte number with blue in bits 0 to 4, green in bits 5 to 10 and red in bits 11 to 15. The masks say the same: 0xF800, 0x07E0, 0x001F. JA2 Stracciatella refuses other masks.

### 256 colours

After the header come these parts:

1. the palette, 256 × 3 bytes: red, green, blue
2. a list with 16 bytes for each picture
3. the packed pixels
4. the extra data

An entry of the list:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | place of the picture, counted from the start of the packed pixels |
| 4 | 4 | its packed size |
| 8 | 2 | horizontal shift, with sign |
| 10 | 2 | vertical shift, with sign |
| 12 | 2 | height |
| 14 | 2 | width |

### ETRLE packing

Each row is packed by itself. A control byte n says what follows:

- 0: the end of the row
- 1 to 127: n pixels follow, one byte each
- 128 to 255: n − 128 clear pixels, no bytes follow

Clear pixels get colour number 0.

### Extra data

16 bytes for each picture:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | direction of the wall |
| 1 | 1 | number of ground pieces that it covers |
| 2 | 2 | number of the first entry in the list of covered pieces |
| 4 | 3 | unused |
| 7 | 1 | current frame |
| 8 | 1 | number of frames; not 0 only in the first picture of an animation or direction |
| 9 | 1 | flags: full piece, animated, dynamic, can be used, ignores height, uses the height of the ground |
| 10 | 6 | unused |

## Open questions and notes

- The flag for ZLIB exists, but the wiki saw no such file and JA2 Stracciatella refuses it. Wizardry8Editor has code for it that its author couldn't test.
- Wizardry8Editor works around pictures of Wizardry 8 with a wrong mask for green (0x0701).
- The wiki says that in some files the extra data size may sit 3 bytes earlier. The source of JA2 Stracciatella has it at offset 48.

## Sources

- [`ImgFmt.h`](https://github.com/ja2-stracciatella/ja2-stracciatella/blob/761db5735901ba1d9d72fbb9b209b63128da6014/src/sgp/ImgFmt.h)
- [`STCI.cc`](https://github.com/ja2-stracciatella/ja2-stracciatella/blob/761db5735901ba1d9d72fbb9b209b63128da6014/src/sgp/STCI.cc)
- [`Sti.py`](https://github.com/ja2-stracciatella/ja2-open-toolset/blob/ebe72d711438ea8620721c4184bc502c3ba4eccd/ja2py/fileformats/Sti.py)
- [`ETRLE.py`](https://github.com/ja2-stracciatella/ja2-open-toolset/blob/ebe72d711438ea8620721c4184bc502c3ba4eccd/ja2py/fileformats/ETRLE.py)
- [`STI.cpp`](https://github.com/anonidiot/Wizardry8Editor/blob/4d451e8e31106cc5d6ad86b69a00b0d2a3c26c01/src/STI.cpp)
- [STCI format description](http://ja2v113.pbworks.com/w/page/4218367/STCI%20%28STI%29%20format%20description)
