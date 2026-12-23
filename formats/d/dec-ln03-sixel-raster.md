---
id: dec-ln03-sixel-raster
name: "DEC LN03 sixel raster"
also_known_as: []
kinds: ["raster"]
extensions: ["ln03"]
mime_types: []
platforms: []
developers: ["Digital Equipment Corporation"]
first_released: "<=1992"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# DEC LN03 sixel raster

Printer output for Digital's LN03 Plus laser printer, holding one black-and-white picture as [sixel](../s/sixel.md) data between page-setup codes. It is a print file rather than a picture format of its own; the name comes from Netpbm's pbmtoln03, which writes it.

## How to recognise it

No fixed extension. Files from pbmtoln03 start with the bytes `1B 5B 21 70` (escape, `[!p`), and the picture itself starts later with escape, `P0;0;1q`.

## Versions and variants

Only pbmtoln03's output is covered here.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads, when told the type with the prefix `SIXEL:` |
| Netpbm pbmtoln03 | writes only: 1-bit pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [pbmtoln03](https://netpbm.sourceforge.net/doc/pbmtoln03.html), Netpbm manual page
- [pbmtoln03 source](https://sourceforge.net/p/netpbm/code/HEAD/tree/trunk/converter/pbm/pbmtoln03.c)
- [VT330/VT340 Programmer Reference, chapter 14](https://www.vt100.net/docs/vt3xx-gp/chapter14.html): DEC's description of sixel data, which lists the LN03 among the printers that take it

## Samples

None recorded yet.

## Original software

- [pbmtoln03](https://netpbm.sourceforge.net/doc/pbmtoln03.html), part of Netpbm, open source; writes the format

## Related formats

- [Sixel](../s/sixel.md): the picture data inside

## Technical specification

From pbmtoln03, all text:

1. a printer reset and settings for units, margins and page length (escape sequences ending in `p`, `h`, `I`, `l`, `s`, `r`, `t`)
2. escape `P0;0;1q` and `"1;1`: start of the sixel data, square pixels
3. sixel rows, each character holding 6 pixels in a column, with repeats written as `!` and a count
4. escape `\`: end of the sixel data

## Open questions and notes

- The printer codes before the picture hide it from ImageMagick's signature test. ImageMagick writes plain sixel, without those codes.
- The year of the printer was not found; 1992 is the date in pbmtoln03's manual page.
- This could be folded into the sixel page.

## Sources

- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [im: `coders/sixel.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/sixel.c)
- Date: Tim Cook, 26 February 1992, [pbmtoln03](https://netpbm.sourceforge.net/doc/pbmtoln03.html)
- [pbmtoln03 source](https://sourceforge.net/p/netpbm/code/HEAD/tree/trunk/converter/pbm/pbmtoln03.c)
