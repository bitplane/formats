---
id: lavaflow
name: "LAVAFLOW (Zenographics printer language)"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["Zenographics"]
first_released: ""
date_basis: "no source"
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

# LAVAFLOW (Zenographics printer language)

A printer language by Zenographics that looks like HP's PCL but only carries bitmaps. A page is one black bitmap or four bitmaps for yellow, magenta, cyan and black, packed with JBIG. Colour laser printers by Konica Minolta, Xerox and Oki use it.

## How to recognise it

The text line `@PJL ENTER LANGUAGE=LAVAFLOW` near the start

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [lavadecode](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/lavadecode.c) (C), part of foo2zjs | lists the commands and saves the bitmaps as PBM |
| [foo2lava](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/foo2lava.c) (C), part of foo2zjs | makes the data from bitmaps |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from Zenographics.

- [foo2zjs](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/lavadecode.c): `lavadecode.c`, source of a reader
- [foo2zjs](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/foo2lava.c): `foo2lava.c`, source of a writer, with a list of printers
- [Undocumented Printing: LAVAFLOW](http://web.archive.org/web/2015id_/http://www.undocprint.org/formats/page_description_languages/lavaflow), archived: an example

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [JBIG](../j/jbig.md): the packing of the bitmaps
- [PCL raster / Printer Command Language](../p/pcl-raster-printer-command-language.md): the language it looks like
- [SuperPrint spool file (IMF)](../s/superprint-imf.md): another format of Zenographics

## Technical specification

From the source of `lavadecode` and `foo2lava`.

The data starts with lines of text (PJL), each after `ESC %-12345X`. The last one is `@PJL ENTER LANGUAGE=LAVAFLOW`. After it come commands: the byte 1B (hex), a sign, a small letter, a number in digits and a capital letter. `ESC E` is a reset. `ESC %-12345X` ends the job.

For each page:

| Command | Meaning |
|---|---|
| `ESC *r n U` | the number of planes: 1 for black, −1004 for four colours |
| `ESC *g n W` | a table of n bytes follows: 8 for black, 26 for colour |
| `ESC *b1234M` | packing with JBIG |
| `ESC &l n A` | paper: 2 Letter, 3 Legal, 25 A5, 26 A4, 101 any other size |
| `ESC *r n S`, `ESC *r n T` | width and height in dots |
| `ESC *p n X`, `ESC *p n Y` | place of the picture |
| `ESC *r1A` | the bitmaps start |
| `ESC *b20V` | the JBIG header of 20 bytes follows |
| `ESC *b n V`, `ESC *b n W` | n bytes of JBIG data follow; `W` is the last part of a plane |
| `ESC *rC` | end of the page |

**Table**: the byte 2, the number of planes (1 or 4), then for each plane 6 bytes: dots per inch across (2 bytes, highest first), dots per inch down (2 bytes), 0, and 2.

**Planes** come in the order yellow, magenta, cyan, black. Each has its own JBIG header and data. `foo2lava` fills the last part of a plane with zeros to a multiple of 32 bytes. After each plane it writes the number of dots that are set (`ESC *x n` with `Y`, `M`, `C` or `K`) and not set (`U`, `V`, `Z` or `W`).

## Open questions and notes

- Made for: Konica Minolta magicolor
- Made for: Xerox Phaser 6115MFP and 6121MFP
- Made for: Oki C110

## Sources

- Date: no source
- [foo2zjs](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/lavadecode.c)
- [foo2zjs](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/foo2lava.c)
- [Undocumented Printing: LAVAFLOW](http://web.archive.org/web/2015id_/http://www.undocprint.org/formats/page_description_languages/lavaflow)
