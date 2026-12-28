---
id: ipds-intelligent-printer-data-stream
name: "IPDS (Intelligent Printer Data Stream)"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: []
mime_types: []
platforms: ["IBM mainframe", "printers"]
developers: ["IBM", "AFP Consortium"]
first_released: "<=1987"
date_basis: "sourced limit: the oldest copyright year in the IPDS Reference"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples"]
---

# IPDS (Intelligent Printer Data Stream)

The language between a computer and a page printer in IBM's printing system AFP. A page holds text, bitmaps, graphics and bar codes as separate blocks. The printer answers each group of commands, so it is meant for a line and not for a file.

## How to recognise it

Commands of the form length (2 bytes), D6 (hex), command code (1 byte), flags (1 byte)

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Printers with IPDS | print the data |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [IBM: IPDS and SCS Technical Reference](https://public.dhe.ibm.com/printers/downloads/jp/manual/pdf/ipds_tech_ref.pdf), S544-5312-07, 2000 (PDF): the commands as used by IBM's Network Printers and Infoprint printers
- [AFP Consortium: publications](https://afpconsortium.org/publications.html): the current IPDS Reference and the references for its image and graphics parts
- [IBM: Intelligent Printer Data Stream Reference](https://archive.org/details/bitsavers_ibminfoprielligentPrinterDataStreamReference200211_6842032), S544-3417-06, seventh edition, November 2002: the full description of the data stream

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [IOCA / IBM MO:DCA image](../i/ioca-ibm-mo-dca-image.md): the image format inside the newer image command

## Technical specification

From IBM's technical reference. Numbers have the highest byte first.

**Command**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | length of the whole command, 5–7FFF (hex) |
| 2 | 2 | command |
| 4 | 1 | flags; bit 0 (the highest): an answer is wanted; bit 1: a number for the command follows |
| 5 | 2 | number of the command, only when bit 1 is set |
| 7 or 5 | | data |

Some commands (hex): D6AF begin page, D6BF end page, D62D text, D63D and D64D the older kind of image, D63E and D64E the newer kind, D684 and D685 graphics, D680 and D681 bar code, D65D end of a block.

**Older image**: D63D sets it up. Its data has, 2 bytes each, the width and height of the output and the width and height of the input. Then come one byte each: 0 (not packed), 0 (1 bit per dot), and the enlargement of dots and of lines (1 or 2). Then follow the directions of the lines and of their order (2 bytes each: 0, 2D00, 5A00 or 8700 for 0, 90, 180 or 270 degrees), the kind of coordinates, the place and the colour. D64D then carries the plain bitmap, in as many commands as needed. A 1 bit is a coloured dot and a 0 bit leaves the page as it is.

**Newer image**: D63E gives the place, the size and the resolution. D64E carries fields that each start with a code and a length:

| Code | Field |
|---|---|
| 70, 71 | begin, end of the segment |
| 91, 93 | begin, end of the image |
| 94 | unit (1 byte), dots per unit across and down, width, height (2 bytes each) |
| 95 | packing (1 byte), way of recording (1 byte), bit order (1 byte) |
| 96 | bits per dot: 1 or 8 |
| FE92 | image data, with a length of 2 bytes |

Packing: 01 IBM MMR, 03 none, 06 RL4, 81 fax group 3 (two-dimensional), 82 fax group 4. Bit order: 0 means the highest bit is the left dot. With 1 bit per dot a 1 is black and each line fills whole bytes. With 8 bits 0 is black and 255 is white, and the printers of this manual want such an image without packing.

## Open questions and notes

- Made for: IBM mainframes and midrange computers

## Sources

- Date: [IPDS Reference, seventh edition](https://archive.org/details/bitsavers_ibminfoprielligentPrinterDataStreamReference200211_6842032), whose copyright is of 1987 and 2002
- [IBM: IPDS and SCS Technical Reference](https://public.dhe.ibm.com/printers/downloads/jp/manual/pdf/ipds_tech_ref.pdf)
- [AFP Consortium: publications](https://afpconsortium.org/publications.html)
