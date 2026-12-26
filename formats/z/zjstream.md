---
id: zjstream
name: "Zenographics ZjStream"
also_known_as: ["ZJS", "ZjStream wire protocol"]
kinds: ["raster image"]
extensions: ["zjs"]
mime_types: []
platforms: ["laser printers of HP, Minolta, QMS and others"]
developers: ["Zenographics"]
first_released: "<=2003"
date_basis: "sourced limit: the first copyright year in foo2zjs, a free driver"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "foo2zjs"
status: researched
needs: ["date", "samples", "documentation", "second reader"]
---

# Zenographics ZjStream

Print data for simple laser printers that let the computer do the drawing. The file is the list of records that the printer gets: page settings, then the finished dots, packed with [JBIG](../j/jbig.md). HP, Minolta and QMS used it, and several other makers built their own language on the same pattern.

## How to recognise it

The bytes `JZJZ` (4A 5A 4A 5A), often after some lines that begin with `@PJL`. The last of these lines is `@PJL ENTER LANGUAGE=ZJS`, sometimes with blanks around the equals sign. The two bytes `ZZ` (5A 5A) stand at offset 14 of every record. TrID also has a form with the low byte first, which begins `ZJZJ` (from 2 files).

## Versions and variants

- **Black and white**: one JBIG picture for each page.
- **Colour, Minolta and QMS**: four planes, one after the other, 1 or 2 bits per dot.
- **Colour, HP Color LaserJet 2600n**: the planes are cut into bands of 100 rows.
- [XQX](../x/xqx-hp-laserjet.md), [SLX](../s/slx-lexmark.md) and [Hiper-C (Oki)](../h/hiper-c.md) are languages of the same pattern with other record headers.

## What opens it

| Program | What it does |
|---|---|
| [foo2zjs](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/zjsdecode.c) | the program `zjsdecode` lists the records and saves the planes as PBM pictures; the package also writes the format |
| [HPLIP](https://github.com/jpopelka/hplip/blob/85b4baf299f26292df905e2ca5f06d6ba34b3335/prnt/hpcups/LJZjStream.cpp) | HP's own free driver writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [zjs.h](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/zjs.h) and [zjsdecode.c](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/zjsdecode.c): record types, item numbers and a decoder
- [foo2zjs.c](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/foo2zjs.c): the writer, with a list of printers
- [LJZjStream.cpp](https://github.com/jpopelka/hplip/blob/85b4baf299f26292df905e2ca5f06d6ba34b3335/prnt/hpcups/LJZjStream.cpp): HP's writer, for both the black and white and the colour form

## Samples

None recorded yet.

## Original software

- [SuperPrint 3.10](https://winworldpc.com/product/superprint) (1994) by Zenographics at WinWorld, an addition to Windows 3 for better printing. Whether this version writes ZjStream wasn't checked

## Related formats

- [JBIG](../j/jbig.md): the packing of the dots
- [XQX (HP LaserJet)](../x/xqx-hp-laserjet.md), [SLX (Lexmark C500)](../s/slx-lexmark.md), [Hiper-C (Oki)](../h/hiper-c.md): close relatives
- [QPDL and SPL (Samsung)](../q/qpdl-samsung.md), [OAKT (HP Color LaserJet 1500)](../o/oakt-hp-laserjet-1500.md), [HBPL (Host Based Printer Language)](../h/hbpl.md): printer languages for the same task

## Technical specification

From foo2zjs and HP's driver, which agree. All numbers have the high byte first.

The file is: PJL lines (optional), `JZJZ`, then records up to the "end of document" record.

**Record header, 16 bytes**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size of the record with this header |
| 4 | 4 | type |
| 8 | 4 | number of items |
| 12 | 2 | HP's driver writes the size of all items here; foo2zjs calls it reserved |
| 14 | 2 | 5A 5A |

| Type | Record |
|---|---|
| 0, 1 | start and end of the document |
| 2, 3 | start and end of a page |
| 4 | JBIG header, 20 bytes |
| 5 | JBIG data; a long picture is cut into several records of up to 65,536 bytes |
| 6 | end of the JBIG data |
| 7 | signature |
| 8 | plain dots |
| 9, 10 | start and end of a plane |
| 11 | pause, HP 2600n |
| 12 | band of a plane, HP 2600n |

Records are filled up to a multiple of 4 bytes. HP's driver fills JBIG data for some printers to 16 bytes, for others not at all.

**Items.** Each is: size (4, with its own 8-byte header), number (2), kind (1), a parameter (1), then the value. Kind 1 is an unsigned and kind 2 a signed 4-byte number, kind 3 a text that ends with 0, kind 4 a table of bytes with a 4-byte count before it.

| Item | Meaning | Item | Meaning |
|---|---|---|---|
| 0 | number of pages | 12, 13 | width and height of the picture |
| 1, 14 | collate | 15 | quantity |
| 2 | both sides: 1 no, 2 long edge, 3 short edge | 16 | bits per dot |
| 3 | paper, with the codes of Windows (1 letter, 9 A4) | 17, 18 | width and height in steps of the laser |
| 4 | copies | 19 | interlace |
| 5 | paper source | 20 | plane |
| 6 | paper type | 21 | palette |
| 7 | number of planes: 1 or 4 | 22 | edge smoothing (RET) |
| 8, 9 | dots per inch, across and down | 23 | toner saving |
| 10, 11 | offset | 101 to 107 | HP 2600n only |

Numbers from 8000 (hex) are reserved for one maker each: QMS from 8000, Minolta from 8100, HP from 8200. The width in item 12 counts bits, so it is multiplied by the bits per dot. It is rounded up to a multiple of 32.

**Colours.** Plane 1 is cyan, 2 magenta, 3 yellow, 4 black. Both writers send them in the order 3, 2, 1, 4. With 2 bits per dot there are four steps for each ink.

**Bands of the 2600n.** The first type 12 record of each plane holds the JBIG header and the plane's size as items. After that, every band has one type 12 record for each plane, with the number of the plane as an item and the JBIG data behind the items, filled up to 4 bytes.

## Open questions and notes

- foo2zjs's own decoder prints the names of planes 2 and 3 the other way round. The two writers and foo2zjs's help text agree with the order given here.
- foo2zjs's comments name a site of Zenographics with a description of the format, `ddk.zeno.com`. It was not looked for in archives.

## Sources

- [zjs.h](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/zjs.h)
- [zjsdecode.c](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/zjsdecode.c)
- [foo2zjs.c](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/foo2zjs.c)
- [LJZjStream.cpp](https://github.com/jpopelka/hplip/blob/85b4baf299f26292df905e2ca5f06d6ba34b3335/prnt/hpcups/LJZjStream.cpp)
- [TrID: ZjStream (little-endian)](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/z/zjs-le.trid.xml)
