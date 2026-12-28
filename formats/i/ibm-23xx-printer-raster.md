---
id: ibm-23xx-printer-raster
name: "IBM 23XX printer raster"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: []
developers: ["IBM"]
first_released: "~1988"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "samples"]
---

# IBM 23XX printer raster

Pictures as sent to dot-matrix printers of the IBM 23XX family. It is a stream of printer commands, not a file format made for keeping pictures.

## How to recognise it

No signature was found.

## Versions and variants

None were found.

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| Netpbm `pbmtoibm23xx` | only writes |

This comes from the source of the tool. No files have been opened to test it.

## Documentation

- [Netpbm: pbmtoibm23xx](https://netpbm.sourceforge.net/doc/pbmtoibm23xx.html)
- [`pbmtoibm23xx.c`](https://github.com/jwilk-mirrors/netpbm/blob/43848b818209fec06cf6a556d4e27655bc9e58ac/converter/pbm/pbmtoibm23xx.c): the source of the tool, by Jorrit Fahlke (2004)
- [IBM Personal Printer Series II 2390 and 2391](https://archive.org/details/ibm_personal_printer_series_ii_2390_and_2391_g221-3168-00) (1991): a leaflet about two of the printers

## Samples

None recorded yet.

## Original software

- [Netpbm](https://netpbm.sourceforge.net/doc/pbmtoibm23xx.html), open source; writes the format

## Related formats

None recorded yet.

## Technical specification

Black and white, with 60, 120 or 240 dots per inch across and down. The rest is from the source of the Netpbm tool; bytes are in hex.

- `11` at the start switches the printer on.
- Then come strips, 8 dots high: `1B`, a letter, the number of columns (2 bytes, low byte first) and one byte for each column. The top dot is the highest bit.
- After a strip: `0D`, which goes back to the left edge, and `1B 4A` with one byte, which feeds the paper.
- `0C` ends the page.

| Letter | Dots per inch across |
|---|---|
| `K` | 60 |
| `L` | 120, slow |
| `Y` | 120, fast |
| `Z` | 240 |

The needles are 1/60 inch apart. For 120 or 240 dots per inch down, the printer goes over the same strip 2 or 4 times, and the paper moves a little in between. Each pass prints every second or fourth row.

## Open questions and notes

- The author of the tool took the commands from a description by Brother, whose printers can act like those of IBM. He found the smallest feed to be 1/240 inch on his printer, where that text says 1/216.

## Sources

- Date: no source
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [Netpbm: pbmtoibm23xx](https://netpbm.sourceforge.net/doc/pbmtoibm23xx.html)
- [`pbmtoibm23xx.c`](https://github.com/jwilk-mirrors/netpbm/blob/43848b818209fec06cf6a556d4e27655bc9e58ac/converter/pbm/pbmtoibm23xx.c)
