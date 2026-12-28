---
id: slx-lexmark
name: "SLX (Lexmark C500)"
also_known_as: ["Software Imaging K.K. SLX"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["Software Imaging K.K."]
first_released: "<=2006"
date_basis: "sourced limit: the copyright line of the free decoder"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "documentation", "second reader"]
---

# SLX (Lexmark C500)

Print data of the Lexmark C500n colour laser printer, designed by Software Imaging K.K. after the pattern of [Zenographics ZjStream](../z/zjstream.md). The file is the list of records that the printer gets, with the finished dots packed with [JBIG](../j/jbig.md).

## How to recognise it

The four bytes A5 53 4C 58 (`SLX` after A5), or the same ones backwards, 58 4C 53 A5. Lines that begin with `@PJL` may come first. The two bytes A5 A5 stand at offset 14 of every record.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [foo2zjs](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/slxdecode.c) | the program `slxdecode` lists the records and saves the planes as PBM pictures; `foo2slx` writes the format |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [slx.h](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/slx.h) and [slxdecode.c](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/slxdecode.c): record types, item numbers and a decoder
- [foo2slx.c](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/foo2slx.c): the writer

## Samples

None recorded yet.

## Original software

The files come from the maker's printer driver for the C500n, which was not found at archive.org. Lexmark's [page for drivers](https://support.lexmark.com/en_us/drivers-downloads.html) can only be searched by hand. The web archive's copy of the support site of 2007 stops at its start page, and the one address tried for the page of the C500 has no copy.

## Related formats

- [Zenographics ZjStream](../z/zjstream.md): the model for this format
- [JBIG](../j/jbig.md): the packing of the dots

## Technical specification

From foo2zjs's source. No second reader was found.

The records have the 16-byte header of [Zenographics ZjStream](../z/zjstream.md) (size, type, number of items, 2 bytes, signature), the same record types and the same form of items. All numbers have the high byte first. The signature is A5 A5 instead of 5A 5A, and the item numbers are different.

| Item | Meaning, start of the document | Item (hex) | Meaning, start of a page |
|---|---|---|---|
| 0 | number of pages | 100 | paper: 2 A4, 6 letter |
| 1 | collate | 101 | copies |
| 2 | print on both sides | 102 | paper source |
| 3 | text for the display | 103 | paper type |
| 4 | text for changing the paper | 104 | number of planes |
| 5 | print slowly | 105, 106 | dots per inch |
| 6 | leave the sleep mode | 107, 108 | offset |
| 8 | separator sheets | 109, 10A | width and height of the picture |
| 10 | count | 10B, 10C | custom paper size |
| | | 10D, 10E | width and height in steps of the laser |

The planes come in the order black, cyan, magenta, yellow.

## Open questions and notes

None recorded yet.

## Sources

- [slx.h](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/slx.h)
- [slxdecode.c](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/slxdecode.c)
- [foo2slx.c](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/foo2slx.c)
