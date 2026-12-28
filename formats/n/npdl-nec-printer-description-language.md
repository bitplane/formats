---
id: npdl-nec-printer-description-language
name: "NPDL (NEC)"
also_known_as: ["NEC Printer Description Language"]
kinds: ["document, catalogue or container"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["NEC"]
first_released: "<=1991"
date_basis: "sourced limit: printers with level 2 were announced in November 1991"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["date", "software that opens it", "samples", "original software"]
---

# NPDL (NEC)

The page language of the MultiWriter laser printers by NEC, sold in Japan. Level 2 came later.

## How to recognise it

Commands start with the byte 28 (`FS`) and end with a full stop. A page often starts with `ESC c1` and `FS d240.`.

## Versions and variants

NPDL, and NPDL level 2. Level 2 can turn letters to any angle and print them in any size. It was in four printers that NEC [announced in November 1991](https://museum.ipsj.or.jp/en/computer/device/printer/0047.html). The driver for Ghostscript works with both.

## What opens it

| Program | What it does |
|---|---|
| NEC MultiWriter printers | print the data |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Ghostscript: [`gdevnpdl.c`](https://github.com/ArtifexSoftware/ghostpdl/blob/36ac25fca7ba65a2a24d96d553e8dd63990210b9/contrib/japanese/gdevnpdl.c), a writer by Osamu Watanabe and Norihito Ohmori

## Samples

None recorded yet.

## Original software

No copy was found. The items of the Internet Archive were searched by title and maker, and the web was searched. NEC's site has drivers for its MultiWriter printers, but it refuses automated readers, so it was not looked at.

## Related formats

- [CCITT Group 3](../c/ccitt-group-3.md): the way of packing

## Technical specification

Only the commands that the driver uses. Numbers are text.

| Command | Meaning |
|---|---|
| `ESC c1` | reset |
| `FS d240.` | mode of a page printer |
| `FS fPA4.` | page upright (`P`) or on its side (`L`), and the paper |
| `FS <1/`*dpi*`,i.` | dots per inch for bitmaps: 160, 200, 240, 400 or 600 |
| `FS x`*n*`.` | copies |
| `FS e`*x*`,`*y*`.` | place |
| `FS i`*w*`,`*h*`,`*c*`,1/1,1/1,`*n*`,`*dpi*`.` then data | bitmap |
| `FS Y` … `FS Z` | drawings, with commands such as `NP;` (new path), `PA` (points), `CP` (close) and `FL0;` (fill) |

A form feed prints the page.

**Bitmap**: *w* and *h* are the width and height in dots, *n* the number of bytes that follow. The driver sends widths that are a multiple of 8. 1 is black. Rows run from the top down.

- *c* = 0: plain rows. The highest bit of a byte is the dot on the left.
- *c* = 1: packed with the codes of one-dimensional Group 3 (MH). Every row starts with the end-of-line code 000000000001, then come runs, white first. After the last row stand six end-of-line codes. The first bit of a code goes into the **lowest** bit of a byte. Zeros in front of the six codes make the last one end at the end of a byte. A run longer than 2623 dots is cut: 2623 dots, 0 dots of the other colour, and the rest.

## Open questions and notes

- The driver sends a bitmap plain only if packing doesn't make it smaller.
- A description by NEC wasn't found.

## Sources

- Date: [printers of 1991 at the IPSJ Computer Museum](https://museum.ipsj.or.jp/en/computer/device/printer/0047.html)
- [`gdevnpdl.c`](https://github.com/ArtifexSoftware/ghostpdl/blob/36ac25fca7ba65a2a24d96d553e8dd63990210b9/contrib/japanese/gdevnpdl.c)
