---
id: furcadia-fox
name: "Furcadia art (FSH, FS2, FOX)"
also_known_as: ["Furcadia Shapes", "FOX5"]
kinds: ["game graphics, sprite or bitmap font", "animation"]
extensions: ["fox", "fsh", "fs2"]
mime_types: []
platforms: []
developers: ["Dragon's Eye Productions"]
first_released: "<=2008"
date_basis: "the maker's description of FOX versions 1 to 3 is dated 5 November 2008; the older FSH and FS2 have no sourced date"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Furcadia art (FSH, FS2, FOX)

Furcadia is an online world in which players build their own places, called dreams. Its floors, walls, objects, characters and buttons are pictures called shapes. The files for them changed several times: FSH, then FS2, then FOX, and since version 31 of the game FOX5, which has little in common with the older ones.

## How to recognise it

| Kind | Signature |
|---|---|
| FSH | none at the start; the file may end with `FSH1.002` |
| FS2 | `FSH2.002` at the start |
| FOX, versions 1 to 3 | `FSHX` at the start |
| FOX5 | `FOX5.1.1` as the last 8 bytes; the ending is still `.fox` |

## Versions and variants

| Kind | Colours | Largest shape | New |
|---|---|---|---|
| FSH | the game's palette | 255×255 | |
| FS2 | the game's palette | 255×255 | a shape can say which built-in shape it replaces |
| FOX 1 | the game's palette | 65,535 on each side | animation |
| FOX 2 | also 24-bit, with transparency | same | mask for recolouring |
| FOX 3 | same | same | pictures can be PNG; opacity for each frame |
| FOX5 | the game's palette or 32-bit | 2048×2048 | names, authors and licences; several layers; LZMA packing |

## What opens it

| Program | What it does |
|---|---|
| [fox5](https://github.com/phoe/fox5) | Common Lisp library; reads FOX5, FSH, FS2 and the 8-bit pictures of FOX versions 1 and 2, writes FOX5 and PNG |
| [libfurc](https://github.com/FelixWolf/libfurc) | Python library; reads and writes FOX5 |
| [FurcadiaFoxParser-PHP](https://github.com/TheTechmage/FurcadiaFoxParser-PHP) | PHP script for FOX version 1 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FOX5 File Format Specification](https://cms.furcadia.com/448), by the maker
- [Furcadia FOX File Format](https://dev.furcadia.com/docs/026_fox_format.pdf) (PDF), by the maker: versions 1 to 3
- [The maker's folder of documents](https://dev.furcadia.com/docs/), with the palette (`026_furcadia_palette.act`) and a description of recolouring
- [Community notes on FSH](https://github.com/icedraco/furcadia-docs/blob/0bbf99b186b0bd77e1d2e4a373e8ee708779277a/formats/FSH.md) and [on FS2](https://github.com/icedraco/furcadia-docs/blob/0bbf99b186b0bd77e1d2e4a373e8ee708779277a/formats/FS2.md)
- fox5 library: [`fsh-fs2.lisp`](https://github.com/phoe/fox5/blob/9af77d3e36004ae74d981175a4b25b3db5e2cf50/convert/fsh-fs2.lisp), [`fox1.lisp`](https://github.com/phoe/fox5/blob/9af77d3e36004ae74d981175a4b25b3db5e2cf50/convert/fox1.lisp), [`footer.lisp`](https://github.com/phoe/fox5/blob/9af77d3e36004ae74d981175a4b25b3db5e2cf50/fox5/read-write/footer.lisp) and [`images.lisp`](https://github.com/phoe/fox5/blob/9af77d3e36004ae74d981175a4b25b3db5e2cf50/fox5/read-write/images.lisp)
- [libfurc: `fox5.py`](https://github.com/FelixWolf/libfurc/blob/f5d07df6b9c579df342745ee769da4b19408206b/libfurc/fox5.py)
- [FurcadiaFoxParser-PHP: `fox.php`](https://github.com/TheTechmage/FurcadiaFoxParser-PHP/blob/b39c0592dc409106e1adc6e1c38fac7c2e801e43/fox.php)

## Samples

- [The maker's folder](https://dev.furcadia.com/docs/) has a set of test files, `fox-testsuite-v3.zip`.

## Original software

Furcadia by Dragon's Eye Productions, with its tools: the description of 2008 names an FSH Editor, that of FOX5 a FOX Editor.

## Related formats

- [PNG](../p/png.md): packing of pictures in FOX version 3

## Technical specification

In FSH, FS2 and FOX 1 to 3 numbers have the low byte first. In FOX5 the high byte comes first.

**FSH.**

| Bytes | Content |
|---|---|
| 2 | number of shapes, N |
| 2 × N | size of the data of each shape |
| | the shapes |
| 8 | `FSH1.002`, not always there |

A shape is its width and height (1 byte each), a signed offset across and down (1 byte each), and one byte for each point: a number in the game's palette. The bottom row comes first.

**FS2.** `FSH2.002`, then the number of shapes (4 bytes) and 4 bytes of flags. The last of these four is 1 if the pictures are encrypted. There is no list of sizes. A shape is as in FSH, but between the offsets and the points stand 2 more bytes: the number of the shape it replaces.

**FOX versions 1 to 3.** The header has 28 bytes:

| Offset | Bytes | Content |
|---|---|---|
| 0 | 4 | `FSHX` |
| 4 | 4 | version: 1, 2 or 3 |
| 8 | 4 | number of shapes |
| 12 | 4 | program that wrote the file: 0 FSH Editor, 1 upload of a dream |
| 16 | 4 | 0; anything else means encryption |
| 20 | 8 | reserved |

Each shape starts with four numbers of 2 bytes: flags (1 can be walked on, 2 can be picked up, 4 can be sat on), number of the shape it replaces or -1, number of frames, number of animation steps. In version 3 an extra block follows, whose first 2 bytes are its size, these two included. Then come all frames, then all steps.

A frame of FOX 1 to 3:

| Offset | Bytes | Content |
|---|---|---|
| 0 | 2 | kind: 1 palette, 2 BGR, 3 BGR with transparency, 7 the same with a mask for recolouring |
| 2 | 2 | width |
| 4 | 2 | height |
| 6 | 4 | position of the shape: x, y, signed |
| 10 | 4 | position of the character: x, y, signed |
| 14 | 4 | size of the picture data |

In version 3 an extra block comes between this and the picture: its own size (2 bytes), opacity (1 byte) and packing (1 byte: 0 none, 1 PNG).

- Kind 1 has one byte for each point. Colour 0 is transparent. Two readers agree that the bottom row comes first.
- Kind 2 has 3 bytes for each point: blue, green, red. Black (0, 0, 0) is transparent.
- Kind 3 has the same, followed by a separate plane with one byte for each point, where 255 is solid.
- Kind 7 has one more plane after that, the mask for recolouring.
- Version 1 has only kind 1. The other kinds came with version 2.
- With PNG packing a picture of kind 1 is one grey PNG whose values are the palette numbers. In the other kinds the colours, the transparency and the mask are separate PNG pictures, one after the other: the first in RGB, the others in grey.

An animation step is 6 bytes: its type (2 bytes, 1 to 28, such as show a frame, wait, loop, jump or move) and two signed numbers.

**FOX5.** The file consists of a packed block of commands, the packed pictures one directly after the other, and a footer of 20 bytes:

| Offset in the footer | Bytes | Content |
|---|---|---|
| 0 | 1 | packing: 2 LZMA; 1 is reserved for zlib |
| 1 | 1 | encryption: 0 none |
| 2 | 2 | reserved |
| 4 | 4 | packed size of the block of commands |
| 8 | 4 | its unpacked size |
| 12 | 8 | `FOX5.1.1` |

Each packed part starts with the usual 13 bytes of an LZMA file: 5 bytes of settings, then the unpacked size in 8 bytes, low byte first.

The unpacked block starts with four zero bytes. Then come commands, each a letter followed by its values. `L` opens a list: 1 byte for the level and 4 bytes for the number of items. `<` ends an item. The levels are 0 file, 1 object, 2 shape, 3 frame and 4 sprite. A command does not give its length, so a reader has to know every letter.

| Letter | Level | Values |
|---|---|---|
| `S` | file | number of pictures (4 bytes); for each its packed size (4), width (2), height (2) and kind (1): 0 palette, 1 32-bit |
| `i` | object | its number (4 bytes, signed; -1 means by position) |
| `n`, `d` | object | name, description: length (2 bytes) and text in UTF-8 |
| `t` | object | type (1 byte), such as 1 floor, 2 item, 5 avatar, 8 wall |
| `!` | object | flags (1 byte) |
| `p`, `s`, `D`, `R` | shape | purpose, state, direction (1 byte each), scale (2 bytes) |
| `K` | shape | number of animation steps (2 bytes), then 6 bytes each |
| `o`, `f` | frame | offset of the frame, offset of the character (2 numbers of 2 bytes) |
| `c` | sprite | number of the picture (2 bytes), counted from 1; 0 is an empty picture |
| `C` | sprite | purpose (2 bytes): 0x20 can be recoloured, 0x40 shadow, 0x80 notes for the artist |
| `O` | sprite | empty columns and rows that were cut off at the left and the top (2 numbers of 2 bytes) |

Pictures have the top row first. A 32-bit point is four bytes: transparency, red, green, blue. In a picture that can be recoloured, points with blue 0 are recoloured: red gives the brightness and green says which part of the character the point belongs to.

## Open questions and notes

- The description of FOX 1 to 3 does not state the order of the rows. The order given here comes from two programs, which read only pictures with palette numbers that way.
- One of the libraries can also read encrypted FOX5 files. The maker's description reserves that field and says nothing more.
- The FOX5 fields for keywords, licence, authors, revisions, portals and effects are left out here. The maker's description has them.

## Sources

- [FOX5 File Format Specification](https://cms.furcadia.com/448)
- [Furcadia FOX File Format](https://dev.furcadia.com/docs/026_fox_format.pdf)
- [The maker's folder of documents](https://dev.furcadia.com/docs/)
- [Community notes on FSH](https://github.com/icedraco/furcadia-docs/blob/0bbf99b186b0bd77e1d2e4a373e8ee708779277a/formats/FSH.md)
- [on FS2](https://github.com/icedraco/furcadia-docs/blob/0bbf99b186b0bd77e1d2e4a373e8ee708779277a/formats/FS2.md)
- [`fsh-fs2.lisp`](https://github.com/phoe/fox5/blob/9af77d3e36004ae74d981175a4b25b3db5e2cf50/convert/fsh-fs2.lisp)
- [`fox1.lisp`](https://github.com/phoe/fox5/blob/9af77d3e36004ae74d981175a4b25b3db5e2cf50/convert/fox1.lisp)
- [`footer.lisp`](https://github.com/phoe/fox5/blob/9af77d3e36004ae74d981175a4b25b3db5e2cf50/fox5/read-write/footer.lisp)
- [`images.lisp`](https://github.com/phoe/fox5/blob/9af77d3e36004ae74d981175a4b25b3db5e2cf50/fox5/read-write/images.lisp)
- [libfurc: `fox5.py`](https://github.com/FelixWolf/libfurc/blob/f5d07df6b9c579df342745ee769da4b19408206b/libfurc/fox5.py)
- [FurcadiaFoxParser-PHP: `fox.php`](https://github.com/TheTechmage/FurcadiaFoxParser-PHP/blob/b39c0592dc409106e1adc6e1c38fac7c2e801e43/fox.php)
