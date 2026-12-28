---
id: bbn-bitgraph-graphics
name: "BBN BitGraph graphics"
also_known_as: ["BitGraph DPD"]
kinds: ["raster"]
extensions: ["bg"]
mime_types: []
platforms: ["BBN BitGraph terminal"]
developers: ["BBN"]
first_released: "<=1983"
date_basis: "sourced limit: the manual of May 1983"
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

# BBN BitGraph graphics

A black and white picture as a string of characters for the BBN BitGraph, a terminal that could show graphics. The program that made it printed it straight to the terminal.

## How to recognise it

The picture starts with the escape byte and `P:` (`1B 50 3A`). A command to set the position, `1B 3A`, can come before it. The extension is `.bg`.

## Versions and variants

The program knows two ways to write large numbers, plain and negative. Both seem to work on the terminal.

## What opens it

The terminal itself shows it. No open reader was found.

| Program | What it does |
|---|---|
| netpbm pbmtobbnbg | writes only |

This comes from an independent secondary source. No files have been opened to test it.

## Documentation

- [netpbm: `pbmtobbnbg`](https://netpbm.sourceforge.net/doc/pbmtobbnbg.html)
- [netpbm: `pbmtobbnbg.c`](https://sourceforge.net/p/netpbm/code/HEAD/tree/advanced/converter/pbm/pbmtobbnbg.c), its source
- [BitGraph User's Manual, version 3.2](https://archive.org/details/bitsavers_bbnbitgraplVer3.2May83_7165856), BBN, May 1983: the manual of the terminal. The command is in chapter 4 under "Display Pixel Data" (BBNDPD), and appendix C gives the packing of the pixels

## Samples

None recorded yet.

## Original software

- netpbm pbmtobbnbg; any, open source; full program
- That program is by a third party. The reader is built into the terminal

## Related formats

None recorded yet.

## Technical specification

From the source of `pbmtobbnbg` and the manual of the terminal, which agree. After `1B 50 3A` come three numbers with semicolons between them: how to draw (3 replaces what is there), the width and the height. The letter `s` and a new line follow. Then come the pixels, 16 at a time, 1 for black, each row filled up to 16. Each group of 16 is a number written with one to three characters: the upper 6 bits and the middle 6 bits as characters from `@` on, and the lowest 4 bits as `0` to `?`, or as a space to `/` if the number is negative. Leading zeros are left out. `1B 5C` ends the picture.

The manual adds:

- The first number is one of 16 ways to combine the new pixels with those on the screen.
- The picture is filled from left to right, then from top to bottom.
- Line ends, tabs and form feeds may stand anywhere between the characters. Any other control character ends the picture.
- The screen stands upright, 768 pixels wide and 1024 high.

## Open questions and notes

None recorded yet.

## Sources

- Date: [BitGraph User's Manual, version 3.2](https://archive.org/details/bitsavers_bbnbitgraplVer3.2May83_7165856), BBN, May 1983
- [netpbm: `pbmtobbnbg.c`](https://sourceforge.net/p/netpbm/code/HEAD/tree/advanced/converter/pbm/pbmtobbnbg.c)
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
