---
id: gemini-10x-printer-graphics
name: "Star Gemini-10X printer graphics"
also_known_as: ["Gemini 10X", "10x"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["Star Mfg. Co."]
first_released: "<=1990"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["samples", "date"]
---

# Star Gemini-10X printer graphics

The bit-image commands of Star's Gemini-10X and Gemini-15X, nine-pin matrix printers for home computers. A picture is sent as bands of eight rows. Netpbm can write such a stream to a file.

## How to recognise it

There is no header. A file from Netpbm starts with `1B 41 08` in the low resolution or `1B 33 01` in the high one, and ends with `1B 40`. Files for Epson printers of the same time can start in the same way.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Netpbm `pbmto10x` | writes only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Gemini-10X/15X User's Manual, Star](https://www.minuszerodegrees.net/manuals/Star%20Micronics/dot_matrix/Star%20Micronics%20-%20Gemini-10X%20and%20Gemini-15X%20-%20Users%20Manual.pdf): pages 90 to 92 explain the graphics commands; the reference part lists the line feeds
- [Netpbm: `pbmto10x.c`](https://github.com/jwilk-mirrors/netpbm/blob/d19b6511bec0b9f714f0397350cfecb8df115135/converter/pbm/pbmto10x.c), Ken Yap, 1990 and 1994, in an unofficial mirror of Netpbm
- [Netpbm: manual of `pbmto10x`](https://netpbm.sourceforge.net/doc/pbmto10x.html)
- [Gemini-10X/15X User's Manual](https://archive.org/details/manualzilla-id-5976185), another scan on archive.org

## Samples

None recorded yet.

## Original software

[Printer driver for Windows 3.1](https://archive.org/details/SG10_ZIP) (1992). It was not opened for this page.

## Related formats

- [Epson Printer Bitmaps](../e/epson-printer-bitmaps.md): the Epson codes, which the Netpbm manual calls similar

## Technical specification

From Star's manual. Each graphics command is `1B`, a letter, the number of columns as two bytes (low byte first), and one byte for each column:

| Letter | Mode | Dots across per inch | Most columns on the 10X | On the 15X |
|---|---|---|---|---|
| `K` | low resolution | 60 | 480 | 816 |
| `L` | high resolution | 120 | 960 | 1,632 |
| `y` | high resolution at double speed | 120 | 960 | 1,632 |
| `z` | ultra-high resolution | 240 | 1,920 | 3,264 |

Exactly that many bytes have to follow. The paper is moved with other commands: `1B 33 n` sets the line feed to n/144 inch, and `1B 4A n` moves the paper once by n/144 inch.

How `pbmto10x` uses them:

- **Low resolution, 60×72 dots per inch.** `1B 41 08` sets the line feed to 8/72 inch. Then comes one band after the other: a `K` command and a line feed (`0A`). In each column byte the highest bit is the top row, and a set bit is black.
- **High resolution, 120×144 dots per inch.** `1B 33 01` sets the line feed to 1/144 inch. A band has 16 rows and is printed twice: first an `L` command with rows 0, 2, 4 and so on, a line feed, then an `L` command with rows 1, 3, 5 and so on, another line feed, and `1B 4A 0E` to move down the other 14/144 inch.
- White columns at the right end of a band are left out. If a whole band is white, only its line feed is sent.
- `1B 40` ends the picture.

## Open questions and notes

- The file doesn't say how wide the picture is, because each band is cut at its last black column.
- `y` has the same number of columns as `L` because the manual says that it gives the same print at twice the speed.

## Sources

- [Gemini-10X/15X User's Manual, Star](https://www.minuszerodegrees.net/manuals/Star%20Micronics/dot_matrix/Star%20Micronics%20-%20Gemini-10X%20and%20Gemini-15X%20-%20Users%20Manual.pdf)
- [Netpbm: `pbmto10x.c`](https://github.com/jwilk-mirrors/netpbm/blob/d19b6511bec0b9f714f0397350cfecb8df115135/converter/pbm/pbmto10x.c)
- [Netpbm: manual of `pbmto10x`](https://netpbm.sourceforge.net/doc/pbmto10x.html)
