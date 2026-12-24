---
id: apple-imagewriter
name: "Apple ImageWriter printer graphics"
also_known_as: ["Apple Dot Matrix Printer graphics"]
kinds: ["raster image"]
extensions: []
mime_types: []
platforms: ["Apple Dot Matrix Printer", "ImageWriter", "ImageWriter II", "ImageWriter LQ"]
developers: ["Apple"]
first_released: "unknown"
date_basis: "no source"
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

# Apple ImageWriter printer graphics

Print data of Apple's dot matrix printers: the Dot Matrix Printer, the ImageWriter and its successors. The file is the list of commands that the printer gets. Pictures are bands of 8 rows, stored column by column.

## How to recognise it

There is no fixed signature. Bands of dots begin with `ESC G` and four digits.

## Versions and variants

- Dot Matrix Printer, ImageWriter, ImageWriter II: 8 dots in a column.
- ImageWriter LQ: also 24 dots in a column.
- ImageWriter II with a colour ribbon: `ESC K` chooses the colour.

## What opens it

| Program | What it does |
|---|---|
| [GSport](https://github.com/david-schmidt/gsport/blob/1b936279638868dec426718e632b6c7e35e32e34/src/imagewriter.cpp) | an emulator of the Apple IIgs; its ImageWriter part turns the commands into pages |
| [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/gdevadmp.c) | writes it (devices `appledmp`, `iwhi`, `iwlo`, `iwlq` and others) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [gdevadmpl.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/gdevadmpl.c): Ghostscript's older driver
- [gdevadmp.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/gdevadmp.c): Ghostscript's new driver; its header says that it was made with the help of the AI Claude
- [imagewriter.cpp](https://github.com/david-schmidt/gsport/blob/1b936279638868dec426718e632b6c7e35e32e34/src/imagewriter.cpp): GSport's emulation of the printer

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Epson Printer Bitmaps](../e/epson-printer-bitmaps.md): the same idea on Epson printers, with the bits the other way round
- [Star Gemini-10X printer graphics](../g/gemini-10x-printer-graphics.md): another printer of that time

## Technical specification

From the drivers and the emulator. Numbers are digits in ASCII.

| Command | Meaning |
|---|---|
| `ESC G nnnn`, `ESC S nnnn` | *nnnn* columns of dots follow, one byte each |
| `ESC g nnn` | the same, with 8 × *nnn* columns |
| `ESC V nnnn` + 1 byte | the same column *nnnn* times |
| `ESC C nnnn` | LQ: *nnnn* columns, 3 bytes each |
| `ESC U nnnn` + 3 bytes | LQ: the same column *nnnn* times |
| `ESC F nnnn` | place the head at this column |
| `ESC K n` | colour: 0 black, 1 yellow, 2 magenta, 3 cyan; the emulator also has 4 red, 5 green, 6 violet |
| `ESC T nn` | line feed of *nn*/144 inch |
| `ESC >`, `ESC <` | print in one direction, in both |
| `ESC c` | reset |

The LOWEST bit of a byte is the top dot. In the columns with 3 bytes the first byte is the top one.

**Dots per inch across.** One command with one letter sets it: `ESC n` 72, `N` 80, `E` 96, `e` 107, `q` 120, `Q` 136, `p` 144 and `P` 160. The LQ prints twice as many for its own columns.

Dots are 1/72 inch apart going down. For 144 dpi the driver prints the even rows, moves the paper by 1/144 inch and prints the odd rows between them.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [gdevadmpl.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/gdevadmpl.c)
- [gdevadmp.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/gdevadmp.c)
- [imagewriter.cpp](https://github.com/david-schmidt/gsport/blob/1b936279638868dec426718e632b6c7e35e32e34/src/imagewriter.cpp)
