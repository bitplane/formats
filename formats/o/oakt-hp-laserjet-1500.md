---
id: oakt-hp-laserjet-1500
name: "OAKT (HP Color LaserJet 1500)"
also_known_as: ["OAKRAS", "Oak Technology printer stream"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["Hewlett-Packard"]
first_released: "<=2003"
date_basis: "sourced limit: the driver CD of 2003"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "second reader"]
---

# OAKT (HP Color LaserJet 1500)

Print data of the HP Color LaserJet 1500 and of some black and white printers. The file is the list of records that the printer gets, with the finished dots packed with [JBIG](../j/jbig.md) piece by piece.

## How to recognise it

Each record starts with the letters `OAKT`, and all records begin at a multiple of 16 bytes, counted from the first one. The printer reports the name `OAKRAS` for this language.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [foo2zjs](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/oakdecode.c) | the program `oakdecode` lists the records and saves the planes as PBM pictures; `foo2oak` writes the format |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [oak.h](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/oak.h) and [oakdecode.c](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/oakdecode.c): record types and a decoder
- [foo2oak.c](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/foo2oak.c): the writer
- [Undocumented Printing](http://web.archive.org/web/2015/http://www.undocprint.org/formats/page_description_languages/oakt): a wiki page with a listing of a decoded file, archive copy
- [HP Color LaserJet 1500, service manual](https://archive.org/details/printermanual-hp-color-laserjet-1500-service-manual): about the printer; not read for the format

## Samples

None recorded yet.

## Original software

- [HP Color LaserJet 1500](https://archive.org/details/hpcolorlaserjet1500), driver CD for Windows, 2003; the driver writes the print data

## Related formats

- [Zenographics ZjStream](../z/zjstream.md), [XQX (HP LaserJet)](../x/xqx-hp-laserjet.md): the languages of other HP LaserJets
- [JBIG](../j/jbig.md): the packing of the dots

## Technical specification

From foo2zjs's source. No second reader was found. All numbers have the **low byte first**, also in the JBIG header, where the standard has the high byte first.

**Record.** `OAKT`, length with this 12-byte header (4), type (4), content. The record is filled up to a multiple of 16 bytes.

| Type (hex) | Record |
|---|---|
| 0D | first record: a number and a 64-byte text |
| 0C | time: a 32-byte text, Unix time, then year, month, day, hour, minute and second; January is 0 |
| 0A | file name, 64 bytes |
| 0F | print on both sides |
| 1F | name of the driver, 36 bytes |
| 0B | end of the document |
| 14, 18 | start and end of a page |
| 15, 17 | start and end of the picture |
| 28 | paper source: 1 or 2 for the trays, 4 by hand, 7 automatic |
| 29 | paper type: a code from 0 (automatic) to 14 and a text |
| 2A | copies |
| 2B | paper size: a code (those of Windows; from 257 on, others) and the size at 1200 dpi |
| 32 | description of a colour picture: four blocks, one for each ink |
| 33 | description of a black and white picture: one block |
| 3C | dots |

A block of 32 or 33 gives, among numbers of unknown meaning, the width and height, the dots per inch, and 1 or 2 bits for each plane.

**Dots.** A 3C record holds a 20-byte JBIG header, the length of the data, the padded length, a number of unknown meaning, the row at which the piece starts, the plane (3 is black) and the sub-plane, then the data. Each record is a complete JBIG picture. The pieces of a plane are put below each other. With 2 bits for each dot there are two sub-planes. Before a normal JBIG decoder can read the header, its three 4-byte numbers must be turned round.

## Open questions and notes

- The help text of `foo2oak` gives the planes as cyan, magenta, yellow, black. The decoder itself only names plane 3.

## Sources

- Date, maker: [the driver CD at archive.org](https://archive.org/details/hpcolorlaserjet1500)
- [oak.h](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/oak.h)
- [oakdecode.c](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/oakdecode.c)
- [foo2oak.c](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/foo2oak.c)
- [Undocumented Printing](http://web.archive.org/web/2015/http://www.undocprint.org/formats/page_description_languages/oakt)
