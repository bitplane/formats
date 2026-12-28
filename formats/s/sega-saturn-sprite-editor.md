---
id: sega-saturn-sprite-editor
name: "Sega Saturn Sprite Editor file"
also_known_as: ["SEGA SPRED"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["spr", "cl", "cg", "map", "anm", "pat"]
mime_types: []
platforms: ["Classic Mac OS", "Sega Saturn", "PlayStation Portable"]
developers: ["Sega"]
first_released: "<=1996"
date_basis: "sourced limit: Sega's Sprite Editor manual, 1996"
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

# Sega Saturn Sprite Editor file

The sprites of a Sega Saturn game, saved by Sega's Sprite Editor for the Macintosh. One file holds a palette, many small pictures, and patterns that put several of them together to a figure. The editor can also write the same things as source code in C or assembler.

## How to recognise it

The text `SEGA SPRED 01.00` at the start of the binary file. Later files begin with `SEGA SPRED 02.00` or `SEGA SPRED 02.0M`.

## Versions and variants

- Binary file, version 01.00: everything in one file. This is the one that Sega describes.
- Binary file, versions 02.00 and 02.0M: in the Sakura Wars games, with the ending `.spr`. The pictures can be packed.
- Source code: separate text files for a C or assembler program. The endings are `.cl` for the colours, `.cg` for the pixels, `.map` for the patterns, and `.anm` and `.pat` for animations.

## What opens it

| Program | What it does |
|---|---|
| [Plugin for the Sakura Wars games in dexvert](https://github.com/Sembiance/dexvert/blob/9bf9cc42f2bd7f02c18d07bf0de8919cda49c876/bin/gameViewerLinux/plugins/g_sakura_wars.py) (Python, source code) | shows the pictures in files of versions 02.00 and 02.0M |
| [`spr.py`](https://github.com/snake7594/sakura-taisen-1-2-psp-korean/blob/367abf6b4a5cf424aefe8f4baab45bea4e84cf1e/tools/spr.py) from a Korean translation of Sakura Wars 1 and 2 for the PSP (Python, source code) | saves them as PNG |

No reader for version 01.00 was found. The text files can be read in any text editor.

## Documentation

- [Sprite Editor binary format](https://www.infochunk.com/saturn/segahtml_en/grph/frm/mac_sprt.htm) and [text format, version 1.32](https://www.infochunk.com/saturn/segahtml_en/grph/frm/mac_132f.htm), Sega's descriptions of 1997, translated from Japanese by machine
- `SprEdit.pdf` in `Saturn.zip` of [Sega Saturn Dev Documentation and Utilities](https://archive.org/details/satrun_dev): Sega's manual for the Sprite Editor, in English, made in February 1996. It shows how the program is used, not the layout of the files.

## Samples

None recorded yet.

## Original software

Sega's [Sprite Editor](https://www.infochunk.com/saturn/segahtml_en/grph/mac/sprite/hon/p04_10.htm) for the Macintosh.
- The same disc has a Macintosh archive `GRAPHICS.sit` of 5.2 MB, which most likely holds Sega's graphic tools. It was not opened for this page.

## Related formats

- [Sega Saturn DGT and DGT2](../s/sega-saturn-dgt.md): the editor saves single sprites as DGT2.
- [SEGA2D (Sega Saturn scroll data)](../s/sega2d-saturn-scroll.md) does the same job for backgrounds.

## Technical specification

The description does not name the byte order. Its drawings put the high byte first.

### Header, 256 bytes

| Offset | Size | Meaning |
|---|---|---|
| 0 | 16 | `SEGA SPRED 01.00` |
| 16 | 4 + 4 | offset and size of the palette |
| 32 | 4 + 4 | offset and size of the sprites |
| 48 | 4 + 4 | offset and size of the patterns |

The rest is 0.

### Palette

2 bytes with the mode of the colour memory, 14 zero bytes, then the colours. The mode is 0 for 1,024 colours of 2 bytes, 1000 hexadecimal for 2,048 colours of 2 bytes, and 2000 hexadecimal for 1,024 colours of 4 bytes. A colour of 2 bytes has 1 free bit, 5 bits blue, 5 bits green and 5 bits red, from the highest bit down.

### Sprites

2 bytes with the number of sprites, 14 zero bytes, a header of 16 bytes for each sprite, then the pixels.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 2 | colour mode |
| 6 | 2 | place of the palette, in bytes from the start of the colour memory |
| 8 | 4 | place of the pixels, from the start of the pixel data |
| 12 | 4 | size of the pixels in bytes |

The pixels of each sprite start at a multiple of 32 bytes.

| Colour mode | Colours | Pixels |
|---|---|---|
| 0 | 16 | 4 bits, the high half is the even x |
| 1 | 16, through a table | 4 bits, the high half is the even x |
| 2 | 64 | 1 byte |
| 3 | 128 | 1 byte |
| 4 | 256 | 1 byte |
| 5 | 32,768 | 2 bytes, a colour as in the palette |

### Patterns

2 bytes with the number of patterns, 14 zero bytes, a header of 16 bytes for each pattern, then the entries. The header has the place of the first entry (4 bytes, from the start of the entries), the number of entries (2 bytes) and 10 zero bytes.

An entry has 32 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | bit 5: flip top to bottom; bit 4: flip left to right |
| 2 | 2 | 0 |
| 4 | 2 | colour mode, in bits 3 to 5 |
| 6 | 2 | place of the palette, divided by 8 |
| 8 | 2 | place of the pixels, divided by 8 |
| 10 | 2 | bits 8 to 13: width divided by 8; bits 0 to 7: height |
| 12 | 16 | x and y of the four corners, 2 bytes each: top left, top right, bottom right, bottom left |
| 28 | 2 | FFFF hexadecimal |
| 30 | 2 | number of the sprite |

The corners are counted from the origin of the pattern.

### Versions 02.00 and 02.0M

From the source of `spr.py`. The table at offset 16 has more rows, each of four numbers of 4 bytes: offset, size, kind of the part, and one that is not used. The headers of the pictures are as in version 01.00, but the colour mode has two halves:

- low half: 0 or 1 for 4 bits, 2 to 4 for 8 bits, 5 for 16 bits per pixel. In 16-bit pictures the low byte comes first, and red has the high bits
- high half: 0 for plain pixels, anything else for packed ones

The packing is LZSS with a window of 4,096 zero bytes, filled from place FEE hexadecimal on. The bits of a control byte are used from the lowest up. A 1 stands for one byte as it is. A 0 stands for two bytes with a copy: the first byte and the high half of the second are the place in the window, the low half plus 3 is the length.

In the palette, the second number of 2 bytes is 4 when a colour has 4 bytes (alpha, red, green, blue). Otherwise a colour has 2 bytes, as in version 01.00.

## Open questions and notes

- No file was seen.

## Sources

- [Sprite Editor binary format](https://www.infochunk.com/saturn/segahtml_en/grph/frm/mac_sprt.htm)
- [text format, version 1.32](https://www.infochunk.com/saturn/segahtml_en/grph/frm/mac_132f.htm)
- [Sega Saturn Dev Documentation and Utilities](https://archive.org/details/satrun_dev): the list of files and the manual
- [dexvert: `g_sakura_wars.py`](https://github.com/Sembiance/dexvert/blob/9bf9cc42f2bd7f02c18d07bf0de8919cda49c876/bin/gameViewerLinux/plugins/g_sakura_wars.py)
- [`spr.py`](https://github.com/snake7594/sakura-taisen-1-2-psp-korean/blob/367abf6b4a5cf424aefe8f4baab45bea4e84cf1e/tools/spr.py) of a Korean translation of Sakura Wars 1 and 2 for the PSP
