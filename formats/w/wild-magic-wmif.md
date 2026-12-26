---
id: wild-magic-wmif
name: "Wild Magic image (WMIF)"
also_known_as: ["Wild Magic Image File", "WMIF", "WMPF"]
kinds: ["texture"]
extensions: ["wmif", "wmpf"]
mime_types: []
platforms: ["Windows", "Nintendo DS"]
developers: ["Geometric Tools"]
first_released: "<=2006"
date_basis: "sourced limit: the copyright line of the reader's source code"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples", "versions", "specification"]
---

# Wild Magic image (WMIF)

The texture files of Wild Magic, a 3D engine by David Eberly of Geometric Tools. Wild Magic 5 replaced them with another format, WMTF. A game for the Nintendo DS used an own version of the files.

## How to recognise it

The file starts with the text `Wild Magic Image File 4.00` or `Wild Magic Image File 3.00` and a zero byte. A palette file starts with `Wild Magic Palette File 1.00` and a zero byte.

## Versions and variants

| Version | Where it is used |
|---|---|
| 4.00 | Wild Magic 4 |
| 3.00 | the game Sudoku for the Nintendo DSi, with a separate palette file `.wmpf` |

## What opens it

| Program | What it does |
|---|---|
| [Wild Magic 4](https://github.com/wjezxujian/WildMagic4/blob/249a17f8c447cf57c6283408e01009039810206a/LibGraphics/Rendering/Wm4Image.cpp) (C++) | the engine itself reads and writes version 4 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Wild Magic 4: [`Wm4Image.cpp`](https://github.com/wjezxujian/WildMagic4/blob/249a17f8c447cf57c6283408e01009039810206a/LibGraphics/Rendering/Wm4Image.cpp), [`Wm4Image.h`](https://github.com/wjezxujian/WildMagic4/blob/249a17f8c447cf57c6283408e01009039810206a/LibGraphics/Rendering/Wm4Image.h) and [`Wm4ImageVersion.h`](https://github.com/wjezxujian/WildMagic4/blob/249a17f8c447cf57c6283408e01009039810206a/LibGraphics/ObjectSystem/Wm4ImageVersion.h)
- [GBATEK: DS Files, 2D Video](https://problemkaputt.de/gbatek-ds-files-2d-video.htm) by Martin Korth: the files of the DS game

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Wild Magic texture (WMTF)](../w/wild-magic-wmtf.md): the later format

## Technical specification

Numbers have the low byte first and are 4 bytes long.

**Version 4**

| Offset | Meaning |
|---|---|
| 0 | text and zero byte, 27 bytes in all |
| 27 | kind of pixels, see below |
| 31 | number of dimensions, 1 to 3 |
| 35 | three numbers: width, height, depth |
| 47 | pixels |

| Kind | Bytes for a pixel | Pixel |
|---|---|---|
| 0 | 3 | red, green, blue |
| 1 | 4 | red, green, blue, alpha |
| 2, 3, 4 | 4 | depth, a floating point number from 0 to 1 |
| 5 | 3 | cube image: red, green, blue |
| 6 | 4 | cube image: red, green, blue, alpha |
| 7 | 12 | red, green, blue as floating point numbers |
| 8 | 16 | the same with alpha |

All sizes must be powers of two.

**Version 3 on the DS.** After the text come the length of the palette's file name, the name, the kind of pixels (5 for 4 colours, 6 for 16, 7 for 256), the width, the height and the pixels. The lowest row is stored first.

The palette file has its text in 29 bytes, then 4 bytes that seem to be zero, the number of colours (4 bytes) and the colours. Each colour has 2 bytes with values up to 0x7FFF. GBATEK doesn't spell out the order of red, green and blue. Elsewhere on this console red has the lowest bits.

## Open questions and notes

- The reader of version 4 still has a branch for files older than version 3.1, with only a kind, a width and a height. But it refuses such files before it comes to that point.
- The kinds of version 3 have other numbers than those of version 4. They were seen only in the files of the DS game.
- The source of version 4 has a licence that restricts its use. The linked copy was put on GitHub by another person.
- Still to find: an account of the version 3 files made on a computer
- Still to find: order of the six sides in a cube image

## Sources

- [`Wm4Image.cpp`](https://github.com/wjezxujian/WildMagic4/blob/249a17f8c447cf57c6283408e01009039810206a/LibGraphics/Rendering/Wm4Image.cpp)
- [`Wm4Image.h`](https://github.com/wjezxujian/WildMagic4/blob/249a17f8c447cf57c6283408e01009039810206a/LibGraphics/Rendering/Wm4Image.h)
- [`Wm4ImageVersion.h`](https://github.com/wjezxujian/WildMagic4/blob/249a17f8c447cf57c6283408e01009039810206a/LibGraphics/ObjectSystem/Wm4ImageVersion.h)
- [GBATEK: DS Files, 2D Video](https://problemkaputt.de/gbatek-ds-files-2d-video.htm)
