---
id: risc-os-font
name: "Acorn RISC OS font"
also_known_as: ["Acorn Font", "x90y45", "IntMetrics", "Outlines"]
kinds: ["vector", "game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["RISC OS"]
developers: ["Acorn"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: "Acorn Font"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Acorn RISC OS font

The fonts of Acorn's RISC OS. A font is a folder with several files: one with the widths, one with outlines, and perhaps some with ready dots for certain sizes. The system draws letters with soft, grey edges.

## How to recognise it

Outlines and new dot fonts begin with `FONT`. A file of widths has the numbers 16 and 16, 4 bytes each, at offset 40. The old dot font begins mostly with a size and then `04 5A 2D`.

## Versions and variants

| File name | What it holds |
|---|---|
| `IntMetrics` | widths, boxes and kerning |
| `Outlines` | outlines made of lines and Bézier curves |
| `x90y45` | older dot fonts with 16 greys, several sizes in one file |
| `f` and two numbers, such as `f240x120` | dot font with 16 greys. The numbers are the size × 16 in pixels, across and up |
| `b` and two numbers | the same in black and white |

A file for another alphabet has its number after the name.

## What opens it

| Program | What it does |
|---|---|
| RISC OS | draws them |
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/riscos/riscos.py) (Python) | reads the dot fonts, not the outlines |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [RISC OS Programmer's Reference Manual: file formats](http://www.riscos.com/support/developers/prm/fileformats.html), by Acorn, with all parts of the format
- [RISC OS Programmer's Reference Manual: The Font Manager](http://www.riscos.com/support/developers/prm/fontmanager.html), on how the system chooses between the files
- [monobit: `riscos.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/riscos/riscos.py), source of a reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Zap font](../z/zap-font.md): dot fonts of a text editor on RISC OS

## Technical specification

From Acorn's manual. Numbers have the low byte first. "Em" is the size of the font.

**`IntMetrics`**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 40 | name, filled up with `0D` |
| 40 | 8 | 16 and 16 |
| 48 | 1 | number of characters, low byte |
| 49 | 1 | version, 0 or 2 |
| 50 | 1 | flags |
| 51 | 1 | number of characters, high byte |
| 52 | 256 | table: which entry belongs to a character code; 0 if there is none |

If flag 5 is set, a two-byte length stands before the table, and it can be 0. Then follow, for all entries, signed numbers of 2 bytes in 1/1000 em: all left edges, all lower edges, all right edges, all upper edges, all widths, all steps upwards. Flag 0 leaves out the first four, flag 1 the widths and flag 2 the steps. Flag 3 tells that kerning and other data come after them.

**`FONT` files**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `FONT` |
| 4 | 1 | bits for each pixel: 1 or 4, or 0 for outlines |
| 5 | 1 | version, 4 to 8 |
| 6 | 2 | outlines: units in an em. Dots: flags |
| 8 | 8 | box that all characters fit in: x, y, width, height |
| 16 | 36 | versions below 8: places of eight groups of 32 characters, and the end of the file |
| 52 | 2 | length of the table that begins here |
| 54 | | dots: size in 1/16 point and dots per inch across, then the same up |

If a place is the same as the next one, the group is empty. In version 8 there are other fields from offset 16 on: the place of the list of groups, their number, the number of entries for hints, and flags.

In a font of outlines the table has hints, which Acorn calls scaffolding. After the table comes the name, and then the groups.

**A group** begins with 32 places of 4 bytes, counted from there, or 0 for a character that is missing. From version 7 on, 4 bytes of flags stand before them. In a font of outlines of version 6 or more there are also bytes that tell which other groups it needs.

**A character**

| Size | Meaning |
|---|---|
| 1 | flags. 0: coordinates have 12 bits, not 8. 1: 1 bit for each pixel. 2: the first pixel is black. 3: outline. 4 to 7: see below |
| 4 or 6 | box: x, y, width, height |
| | dots or outline |

*Outline.* A series of steps. The two lowest bits of a byte tell which: 0 end, 1 move, 2 line, 3 curve. Move and line have one point, a curve three. The other six bits name the hints for x and y. After the end there can be open lines and other characters to add, such as accents.

*Dots.* Rows from the bottom, without gaps between them. If bits 4 to 7 of the flags are not 0, the dots are packed as lengths of black and white runs.

**`x90y45`**

A list with 16 bytes for each size: points, bits for each pixel (4), dots per inch across and up, 4 bytes 0, place of the data and its length. A zero byte ends it. The data has 4 numbers of 4 bytes, size and dots per inch in both directions, 4 bytes for the box of all characters, and 256 places of 2 bytes, counted from the start of this list. A character has 4 bytes, its box, and then 4 bits for each pixel, rows from the bottom without gaps.

A file of outlines or an `x90y45` file under 256 bytes holds only the name of another font to use.

## Open questions and notes

- The manual tells how the packed dots work in more detail than here.

## Sources

- Date: no source
- [RISC OS Programmer's Reference Manual: file formats](http://www.riscos.com/support/developers/prm/fileformats.html)
- [RISC OS Programmer's Reference Manual: The Font Manager](http://www.riscos.com/support/developers/prm/fontmanager.html)
- [monobit: `riscos.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/riscos/riscos.py)
