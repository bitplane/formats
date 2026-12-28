---
id: cpcl-comtec-printer-control-language
name: "CPCL (Comtec Printer Control Language)"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["Comtec", "Zebra"]
first_released: "<=2005"
date_basis: "sourced limit: the date of an older edition of the manual"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# CPCL (Comtec Printer Control Language)

A language for small mobile label and receipt printers of Comtec, later Zebra. Other makers of such printers use it, too. A label is a list of text commands for text, bar codes, lines and bitmaps.

## How to recognise it

Text in lines that end with carriage return and line feed. A label starts with a line such as `! 0 200 200 210 1` and ends with `PRINT`.

## Versions and variants

None known.

## What opens it

| Program | What it does |
|---|---|
| Mobile printers by Zebra | print the data |
| [virtual-label-printer](https://github.com/kimtrien/virtual-label-printer) | shows how a label would look; written with the help of AI |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Zebra: [CPCL Programming Manual](https://www.zebra.com/content/dam/zebra_new_ia/en-us/manuals/printers/common/programming/cpcl-pm-en.pdf), April 2011 (PDF), with all commands
- Gainscha, a maker of label printers: [`CPCLData.m`](https://github.com/gainscha/ios-gsdk/blob/32d91acbdfd215e23d9a7571a163e50f82cb0415/GSDK/CPCLData.m) and [`CPCLCommand.m`](https://github.com/gainscha/ios-gsdk/blob/32d91acbdfd215e23d9a7571a163e50f82cb0415/GSDK/CPCLCommand.m), which turn a picture into commands
- [CPCL Programming Manual, revision P](https://archive.org/details/manualzilla-id-5916418), April 2005, an older edition

## Samples

None recorded yet.

## Original software

None found. [Zebra's guide for the P4T printer](https://www.zebra.com/content/dam/support-dam/en/documentation/unrestricted/guide/product/p4t-ug-en.pdf) names Label Vista, its free program for Windows that makes labels in this language. In December 2026 archive.org was searched for Label Vista, without a result; Zebra's page for developers refuses automated readers.

## Related formats

- [PCX](../p/pcx.md): the format of stored pictures
- [EPL (Eltron Programming Language)](../e/epl-eltron-programming-language.md): another language of printers by Zebra

## Technical specification

The first line has `!`, the shift of the whole label to the right, the dots per inch across and down, the height of the label, and the number of copies. Places count from the top left corner.

| Command | Meaning |
|---|---|
| `EXPANDED-GRAPHICS` or `EG`, then *w h x y data* | bitmap, each byte as two hexadecimal digits |
| `COMPRESSED-GRAPHICS` or `CG`, then *w h x y data* | the same with plain bytes |
| `VEXPANDED-GRAPHICS` or `VEG`, `VCOMPRESSED-GRAPHICS` or `VCG` | the same two, turned to run up or down the label |
| `PCX` *x y data* | a whole PCX file in black and white |
| `PCX` *x y* `!<`*name* | the same from the memory of the printer |
| `BOX` *x0 y0 x1 y1 width* | frame |
| `LINE` *x0 y0 x1 y1 width* | line |
| `INVERSE-LINE` *x0 y0 x1 y1 width* | swaps black and white in the area |

In the bitmaps *w* is the width in bytes and *h* the height in dots. There are w × h bytes, row by row from the top. "Compressed" only means that no hexadecimal digits are used. The highest bit of a byte is the dot on the left, and 1 is black.

Fonts are files in the printer: `.CPF` for one size, `.CSF` for fonts that can be scaled.

## Open questions and notes

- The manual doesn't say which bit is on the left or that 1 is black. Both come from the code of Gainscha, and virtual-label-printer does the same.
- The manual doesn't show which way the turned bitmaps run. virtual-label-printer turns them by 270 degrees.

## Sources

- Date: [CPCL Programming Manual, revision P](https://archive.org/details/manualzilla-id-5916418), April 2005
- <https://github.com/kimtrien/virtual-label-printer/blob/1e5fc39c25f43dd16f5e43c12fbcb33b1d424c4d/src/cpcl.ts>
- [CPCL Programming Manual](https://www.zebra.com/content/dam/zebra_new_ia/en-us/manuals/printers/common/programming/cpcl-pm-en.pdf)
- [`CPCLData.m`](https://github.com/gainscha/ios-gsdk/blob/32d91acbdfd215e23d9a7571a163e50f82cb0415/GSDK/CPCLData.m)
- [`CPCLCommand.m`](https://github.com/gainscha/ios-gsdk/blob/32d91acbdfd215e23d9a7571a163e50f82cb0415/GSDK/CPCLCommand.m)
