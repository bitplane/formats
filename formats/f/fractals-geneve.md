---
id: fractals-geneve
name: "FRACTALS! picture (Geneve 9640)"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Geneve 9640"]
developers: []
first_released: ">=1987"
date_basis: "sourced limit: the year the computer came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples"]
---

# FRACTALS! picture (Geneve 9640)

The picture of FRACTALS!, a program for the Geneve 9640 that draws fractals, 512 × 212 pixels in 16 colours. It keeps the numbers of the fractal along with the picture. Its author described it on Ninerpedia.

## How to recognise it

Byte 1 is `C` or `M`. The file is made of records of 255 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| FRACTALS! | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Ninerpedia: graphic file formats](https://ninerpedia.org/wiki/Graphic_file_formats): both kinds of record and both kinds of run

## Samples

None recorded yet.

## Original software

- [MDOS folder of the WHTech archive](http://ftp.whtech.com/Geneve/mdos/): `fractal.ark`. The name is all that points to this program

It was not opened for this page.

## Related formats

- [MyArt picture (Geneve 9640)](../m/myart-geneve.md): the picture it took its first part from
- [YAPP picture (Geneve 9640)](../y/yapp-geneve.md): another program of the same computer

## Technical specification

The file has the type DIS/FIX 255 of the TI-99 disk system. Words have the high byte first.

| Offset in the first record | Size | Meaning |
|---|---|---|
| 0 | 1 | background colour |
| 1 | 1 | `C`: the colour is the number of steps modulo 16; `M`: another way to choose the colours, called semi-monotonous |
| 2 | 32 | 16 colours, as in a [MyArt picture](../m/myart-geneve.md) |
| 34 | 8 | smallest x |
| 42 | 8 | largest x |
| 50 | 8 | smallest y |
| 58 | 8 | largest y |
| 66 | 2 | largest number of steps |
| 68 | 4 | zero |
| 72 | 183 | comment |

The later records hold the pixels in words of two kinds:

- 4 bits colour, `000`, 9 bits count: so many pixels of this colour.
- 4 bits colour, `100`, 9 bits count: one pixel of this colour, then so many single pixels. They follow in the next bytes, two in each byte, the high half first.

In the second kind the count leaves out the pixel in the word itself: `180C 2345 6789 ABCD` gives 13 pixels with the colours 1 to 13. A run never goes over the end of a line.

## Open questions and notes

- The table in the source gives a count 9 bits, but the text names 512 as the longest run, which needs 10. How the program writes a run of 512 is open.
- The form of the four numbers of the fractal is not told.
- One search of public code found no open reader.
- [Asgard News, volume 1, number 3](https://archive.org/details/asgard-news-v1-n3) lists a program called FRACTALS of 3 November 1988, a demonstration by Al Beard in the language Fortran for this computer. Whether it is the program of this page is not known.

## Sources

- Date: [Wikipedia: Geneve 9640](https://en.wikipedia.org/wiki/Geneve_9640)
- [Ninerpedia: graphic file formats](https://ninerpedia.org/wiki/Graphic_file_formats)
