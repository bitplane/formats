---
id: zebra-programming-language
name: "ZPL (Zebra Programming Language)"
also_known_as: ["ZPL II", "Zebra Printer Language"]
kinds: ["vector", "document, catalogue or container"]
extensions: ["zpl"]
mime_types: []
platforms: ["Zebra label printers"]
developers: ["Zebra Technologies"]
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
needs: ["date", "samples"]
---

# ZPL (Zebra Programming Language)

The language of Zebra's label printers. A label is written as a text of short commands that place letters, bar codes, boxes, lines and pictures by their position in dots. ZPL II is the form in use; other makers' label printers understand it too.

## How to recognise it

- ASCII text with `^XA` at the start of a label and `^XZ` at its end. A stream can hold many labels one after the other
- Commands start with `^` or `~`, such as `^FO50,60` or `~DGR:LOGO.GRF,1024,8,`
- A file that only loads a picture into the printer begins with `~DG` or `~DY` and has no `^XA`

## Versions and variants

- **ZPL**, the first language, and **ZPL II**, which replaced it and isn't fully compatible with it
- **GRF** is a picture stored in the printer: the plain bits that come with `~DG`
- The label printers of Eltron, now Zebra, use [EPL](../e/epl-eltron-programming-language.md), a different language

## What opens it

| Program | What it does |
|---|---|
| [Labelary](https://labelary.com/viewer.html) | shows a label as a picture (web service) |
| [BinaryKits.Zpl](https://github.com/BinaryKits/BinaryKits.Zpl) | .NET library that writes ZPL and draws it |
| [zplgrf](https://github.com/kylemacfarlane/zplgrf) | Python library; takes the pictures out of `~DG` commands and writes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Zebra's guide to ZPL II](https://docs.zebra.com/us/en/printers/software/zpl-pg/c-zpl-zpl-commands/r-zpl-gf.html), all commands; the link leads to `^GF`
- [Zebra's guide as a PDF](https://www.zebra.com/content/dam/zebra/manuals/printers/common/programming/zpl-zbi2-pm-en.pdf); not opened
- [An Introduction to ZPL](https://labelary.com/zpl.html), Labelary's explanation of a small label
- [ZebraACSCompressionHelper.cs](https://github.com/BinaryKits/BinaryKits.Zpl/blob/25edadaa867472941b7cc0a84802a3e473b4a3b2/src/BinaryKits.Zpl.Label/Helpers/ZebraACSCompressionHelper.cs), [Crc16.cs](https://github.com/BinaryKits/BinaryKits.Zpl/blob/25edadaa867472941b7cc0a84802a3e473b4a3b2/src/BinaryKits.Zpl.Label/Helpers/Crc16.cs) and [GraphicFieldZplCommandAnalyzer.cs](https://github.com/BinaryKits/BinaryKits.Zpl/blob/25edadaa867472941b7cc0a84802a3e473b4a3b2/src/BinaryKits.Zpl.Viewer/CommandAnalyzers/GraphicFieldZplCommandAnalyzer.cs), pictures in BinaryKits.Zpl
- [zplgrf's `__init__.py`](https://github.com/kylemacfarlane/zplgrf/blob/403ed11d2c798607602d80cb9d03601ed0b7e805/src/zplgrf/__init__.py), pictures in Python

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [EPL (Eltron Programming Language)](../e/epl-eltron-programming-language.md), [CPCL (Comtec Printer Control Language)](../c/cpcl-comtec-printer-control-language.md): other languages of Zebra's label printers
- [EPCL (Eltron card printer language)](../e/epcl-card-printer-language.md): for card printers
- [PNG](../p/png.md) and [PCX](../p/pcx.md): formats of stored pictures

## Technical specification

### Commands

A command is `^` or `~`, one or two letters, then its values with commas between them. Small letters are allowed in names. Spaces and line ends don't count, except in `^FD`. A label can change the two signs to others.

Positions and sizes are in dots, from the top left of the label. A printer has 6, 8, 12 or 24 dots per millimetre, and the file doesn't say which one was meant.

| Command | |
|---|---|
| `^XA`, `^XZ` | start and end of a label |
| `^LHx,y` | home position; `^FO` counts from here |
| `^FOx,y,z` | top left of the next field; z = 0 left, 1 right, 2 automatic |
| `^FDtext` | the text, or the data for a bar code |
| `^FS` | end of the field |
| `^A` | font, direction, height, width, for example `^A0,40` |
| `^GBw,h,t,c,r` | box or line: width, height, thickness, colour `B` or `W`, rounding 0–8 |
| `^GDw,h,t,c,o` | diagonal: `o` is `R` (or `/`) leaning right, `L` (or `\`) leaning left |
| `^GFa,b,c,d,data` | picture in the label itself |
| `~DGd:o.x,t,w,data` | stores a picture in the printer |
| `~DYd:f,b,x,t,w,data` | the same for pictures and fonts of several formats |

A box is never smaller than its thickness. The radius of its corners is r ÷ 8 × half of the shorter side.

Bar codes have a command each, such as `^BC` (Code 128), `^B3` (Code 39), `^BQ` (QR code) and `^BX` (Data Matrix).

### Pictures

One bit per dot, 1 = black, the highest bit at the left, the top row first. Every row fills whole bytes. The height isn't written: it is the size divided by the bytes per row.

`^GF`:

| Value | |
|---|---|
| a | `A` hexadecimal text, `B` plain binary, `C` binary, packed by a method that the guide doesn't describe |
| b | number of bytes sent |
| c | number of bytes of the picture |
| d | bytes per row |

`~DG`: `d` is the memory (`R:`, `E:`, `B:` or `A:`), `o.x` the name with up to 8 characters and `.GRF`, `t` the size of the picture in bytes, `w` the bytes per row.

`~DY` also takes PNG (`b` = `P`) and has a letter for the kind of file that is stored: `G` GRF, `P` PNG, `B` BMP, `X` PCX, `T` font.

### Packed hexadecimal text

The digits `0`–`9` and `A`–`F` are the picture, two for each byte. In front of a digit, other letters say how often it is repeated:

| Letters | Times |
|---|---|
| `G` to `Y` | 1 to 19 |
| `g` to `z` | 20, 40, 60, … 400 |

Several letters add up: `M6` = 6666666, `hB` = 40 × B, `vMB` = 327 × B.

- `,` fills the rest of the row with 0
- `!` fills the rest of the row with 1
- `:` at the start of a row repeats the row before

Line ends between the digits don't count.

### B64 and Z64

In place of the hexadecimal text there can be

`:B64:data:crc` or `:Z64:data:crc`

`data` is Base64, for Z64 of a zlib stream. `crc` has four hexadecimal digits: a CRC of 16 bits over the Base64 characters, polynomial 0x1021, highest bit first, start value 0. The size in the command is still that of the unpacked picture.

## Open questions and notes

- Zebra's guide, BinaryKits.Zpl and zplgrf agree on the letters for repeats, on `,` and `:` and on B64 and Z64. Zebra calls the packing of Z64 "LZ77"; both programs use zlib. The kind of CRC comes from the two programs
- `!`: the guide says "ones (1)". BinaryKits.Zpl puts the hexadecimal digit 1, which is only one black dot in four. The guide may mean black dots, which would be the digit F. zplgrf doesn't know the sign
- An example in Zebra's guide has data for Z64 whose first characters (`H4sI`) are those of a gzip file, not of zlib. Whether printers take both is not known

## Sources

- Date: no source
- ZPL and ZPL II: [Wikipedia](https://en.wikipedia.org/wiki/Zebra_Programming_Language)
- [~DG](https://docs.zebra.com/us/en/printers/software/zpl-pg/c-zpl-zpl-commands/r-zpl-dg.html), [~DY](https://docs.zebra.com/us/en/printers/software/zpl-pg/c-zpl-zpl-commands/r-zpl-dy.html), [^GB](https://docs.zebra.com/us/en/printers/software/zpl-pg/c-zpl-zpl-commands/r-zpl-gb.html), [^GD](https://docs.zebra.com/us/en/printers/software/zpl-pg/c-zpl-zpl-commands/r-zpl-gd.html), [^FO](https://docs.zebra.com/us/en/printers/software/zpl-pg/c-zpl-zpl-commands/r-zpl-fo.html)
- [Packing for ~DG and ~DB](https://docs.zebra.com/us/en/printers/software/zpl-pg/c-zpl-adv-techn-advanced-techniques/c-zpl-adv-techn-alternative-data-compression-scheme-dg-db-commands.html)
- [B64 and Z64](https://docs.zebra.com/us/en/printers/software/zpl-pg/c-zpl-zb64-encoding-zb64-encoding-compression/r-zpl-zb64-encoding-introduction-b64-z64.html)
- [Zebra's guide to ZPL II](https://docs.zebra.com/us/en/printers/software/zpl-pg/c-zpl-zpl-commands/r-zpl-gf.html)
- [Zebra's guide as a PDF](https://www.zebra.com/content/dam/zebra/manuals/printers/common/programming/zpl-zbi2-pm-en.pdf)
- [An Introduction to ZPL](https://labelary.com/zpl.html)
- [ZebraACSCompressionHelper.cs](https://github.com/BinaryKits/BinaryKits.Zpl/blob/25edadaa867472941b7cc0a84802a3e473b4a3b2/src/BinaryKits.Zpl.Label/Helpers/ZebraACSCompressionHelper.cs)
- [Crc16.cs](https://github.com/BinaryKits/BinaryKits.Zpl/blob/25edadaa867472941b7cc0a84802a3e473b4a3b2/src/BinaryKits.Zpl.Label/Helpers/Crc16.cs)
- [GraphicFieldZplCommandAnalyzer.cs](https://github.com/BinaryKits/BinaryKits.Zpl/blob/25edadaa867472941b7cc0a84802a3e473b4a3b2/src/BinaryKits.Zpl.Viewer/CommandAnalyzers/GraphicFieldZplCommandAnalyzer.cs)
- [zplgrf's `__init__.py`](https://github.com/kylemacfarlane/zplgrf/blob/403ed11d2c798607602d80cb9d03601ed0b7e805/src/zplgrf/__init__.py)
