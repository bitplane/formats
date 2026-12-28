---
id: sega2d-saturn-scroll
name: "SEGA2D (Sega Saturn scroll data)"
also_known_as: ["SEGA2D", "Sega Saturn Scroll"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["s2d"]
mime_types: []
platforms: ["Classic Mac OS", "Sega Saturn"]
developers: ["Sega"]
first_released: "<=1996"
date_basis: "sourced limit: Sega's Map Editor manual, 1996"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "software that opens it", "second reader"]
---

# SEGA2D (Sega Saturn scroll data)

A background for a Sega Saturn game, saved by Sega's own tools. It holds small tiles, the table that puts them together to pages of 512 x 512 pixels, a map of the pages, and the palette. The data are nearly in the form that the Saturn's second video chip, the VDP2, wants in its memory.

## How to recognise it

The text `SEGA SATURN SCR` at the start. The 16th byte can be anything.

## Versions and variants

None recorded.

## What opens it

No program for current systems was found.

## Documentation

- [SEGA2D](https://www.infochunk.com/saturn/segahtml_en/grph/frm/mac_s2d.htm), Sega's description of 1997, translated from Japanese by machine
- [Pattern name table](https://www.infochunk.com/saturn/segahtml_en/hard/vdp2/hon/p04_61.htm) and [pattern name control register](https://www.infochunk.com/saturn/segahtml_en/hard/vdp2/hon/p04_62.htm), pages of Sega's VDP2 manual with the hardware's form of the same data
- `MapEdit.pdf` in `Saturn.zip` of [Sega Saturn Dev Documentation and Utilities](https://archive.org/details/satrun_dev): Sega's manual for Map Editor 1.81E and Screen Editor 1.07E, in English, made in February 1996. It shows how the program is used, not the layout of the files.
- `2DViewer.pdf` in `Saturn.zip` of [Sega Saturn Dev Documentation and Utilities](https://archive.org/details/satrun_dev): Sega's manual for the 2D Viewer, in English, made in February 1996. It shows how the program is used, not the layout of the files.

## Samples

- [Sega Saturn Dev Documentation and Utilities](https://archive.org/details/satrun_dev), a copy of a disc for makers of games. In its `Saturn.zip`: `SAMPLE/MAP_SAM/` has `CORONA.S2D`, `SATSTEEL.S2D` and `SUNSPOT.S2D`.

## Original software

Sega's graphic tools for the Saturn.
- Map Editor and Screen Editor for the Macintosh save it, and Sega's 2D Viewer shows it on a development machine.
- The same disc has a Macintosh archive `GRAPHICS.sit` of 5.2 MB, which most likely holds Sega's graphic tools. It was not opened for this page.

## Related formats

- [Sega Saturn DGT and DGT2](../s/sega-saturn-dgt.md) is the plain picture format of the same tools.
- [Sega Saturn Sprite Editor file](../s/sega-saturn-sprite-editor.md) does the same job for sprites.

## Technical specification

The description does not name the byte order. Its drawings put the high byte first, and the header of a sample agrees.

### Header, 256 bytes

| Offset | Size | Meaning |
|---|---|---|
| 0 | 16 | `SEGA SATURN SCR` and one free byte |
| 16 | 4 + 4 | offset and size of the map |
| 32 | 4 + 4 | offset and size of the pattern names |
| 48 | 4 + 4 | offset and size of the characters |
| 64 | 4 + 4 | offset and size of the palette |
| 80 | 4 + 4 | offset and size of the attributes |

All other bytes are 0. A part that is missing has offset 0 and size 0.

### Map

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | pages across |
| 2 | 2 | pages down |
| 4 | 12 | all FF hexadecimal |
| 16 | varies | page numbers, row by row |

A page is 512 x 512 pixels. A page number counts the pages in the table of pattern names.

### Pattern names

"Pattern name" is Sega's word for the entry that says which character stands in a place.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | character control |
| 4 | 2 | form of the entries |
| 6 | 10 | all FF hexadecimal |
| 16 | varies | entries, page after page |

In the upper 2 bytes of the character control, bits 4 to 6 give the number of colours (0 = 16, 1 = 256, 3 = 32,768). Bit 0 gives the size of a character: 0 = one cell of 8 x 8 pixels, 1 = 2 x 2 cells.

In the form of the entries, bit 15 says whether an entry has 2 or 4 bytes. Bit 14 is the number mode: 0 = character numbers of 10 bits with flips, 1 = character numbers of 12 bits without flips. The other bits are 0.

An entry of 4 bytes:

| Bits | Meaning |
|---|---|
| 31 and 30 | flips |
| 29 | special priority |
| 28 | special colour calculation |
| 16 to 22 | palette number, in steps of 16 colours |
| 0 to 14 | character number |

An entry of 2 bytes:

| Bits | Meaning |
|---|---|
| 12 to 15 | palette number for 16 colours; for more colours bits 12 to 14 are bits 4 to 6 of it |
| 11 | flip top to bottom, only in 10-bit mode |
| 10 | flip left to right, only in 10-bit mode |
| 0 to 9 or 0 to 11 | character number |

With characters of 2 x 2 cells, an entry of 2 bytes leaves out the two lowest bits of the character number, so multiply it by 4.

A character number counts in steps of 32 bytes from the start of the cells. A cell of 256 colours therefore takes 2 numbers and one of 32,768 colours takes 4.

### Characters

16 bytes FF hexadecimal, then the cells. A cell has 8 x 8 pixels, row by row, in 32 bytes (16 colours), 64 bytes (256 colours) or 128 bytes (32,768 colours). In a character of 2 x 2 cells the order is top left, top right, bottom left, bottom right.

### Palette

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of the first colour |
| 2 | 2 | number of colours |
| 4 | 12 | all FF hexadecimal |
| 16 | 2 each | colours: 1 free bit, 5 bits blue, 5 bits green, 5 bits red |

A picture with 32,768 colours has no palette.

### Attributes

2 bytes for each character. The game may use them as it likes; the hardware has nothing like them.

## Open questions and notes

- The description says about bit 15 of the entry form: 0 = 2 bytes, 1 = 4 bytes. In the hardware register with the same bits it is the other way round: 0 = 4 bytes, 1 = 2 bytes. Which is right for the file is not known. The size of the part tells: a page of 8 x 8 cells has 4,096 entries, one of 2 x 2 cells has 1,024.
- For the entry of 4 bytes, the drawing labels bit 31 "HF" and bit 30 "VF". In the entry of 2 bytes the order is VF, HF. One of them may be a slip.
- No second reader was seen.

## Sources

- [SEGA2D](https://www.infochunk.com/saturn/segahtml_en/grph/frm/mac_s2d.htm)
- [Pattern name table](https://www.infochunk.com/saturn/segahtml_en/hard/vdp2/hon/p04_61.htm)
- [pattern name control register](https://www.infochunk.com/saturn/segahtml_en/hard/vdp2/hon/p04_62.htm)
- [Sega Saturn Dev Documentation and Utilities](https://archive.org/details/satrun_dev): the list of files, one sample and the manuals
