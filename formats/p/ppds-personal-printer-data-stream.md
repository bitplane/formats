---
id: ppds-personal-printer-data-stream
name: "PPDS (Personal Printer Data Stream)"
also_known_as: ["IBM ASCII data stream", "Proprinter data stream"]
kinds: ["document, catalogue or container"]
extensions: []
mime_types: []
platforms: ["IBM printers"]
developers: ["IBM", "Lexmark"]
first_released: "1981"
date_basis: "the IBM Graphics Printer 5152; the name PPDS is from 1989"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["specification", "samples"]
---

# PPDS (Personal Printer Data Stream)

The family of commands for IBM's personal printers: the Graphics Printer, Proprinter, Quietwriter, Quickwriter and the LaserPrinter 4019 and 4029. Text and bitmaps are mixed with control codes. The commands start with the same byte as those of Epson's ESC/P.

## How to recognise it

Text with commands that start with the byte 1B (hex). There is no fixed start.

## Versions and variants

Wikipedia lists levels, each with all of the one before:

- Level 1: the Proprinter printers. Bitmaps of up to 72 × 240 dots per inch.
- Level 2: Quietwriter and Quickwriter, with more fonts and paper trays.
- Level 3: page printers such as the LaserPrinter 4019, with free placing, stored forms and filled areas.

## What opens it

| Program | What it does |
|---|---|
| IBM printers of this family, and others that copy them | print the data |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [IBM: List of IBM PPDS and Epson ESC/P control codes](https://www.ibm.com/support/pages/node/635833): the commands and the bitmaps
- [Wikipedia: Personal Printer Data Stream](https://en.wikipedia.org/wiki/Personal_Printer_Data_Stream): history and levels

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Epson Printer Bitmaps](../e/epson-printer-bitmaps.md): the bitmaps of ESC/P
- [IPDS (Intelligent Printer Data Stream)](../i/ipds-intelligent-printer-data-stream.md): IBM's language for large printers

## Technical specification

From IBM's list; only the bitmaps are given here.

A bitmap is a strip 8 dots high: 1B (hex), a letter, n1, n2, then n1 + 256 × n2 bytes. Each byte is a column of 8 dots with the highest bit at the top. Columns run from left to right. Dots past the right margin are dropped.

| Letter | Dots per inch across | Note |
|---|---|---|
| `K` | 60 | |
| `L` | 120 | at half speed |
| `Y` | 120 | two dots next to each other can't be printed |
| `Z` | 240 | two dots next to each other can't be printed |

All have 72 dots per inch down. To put strips right below each other, the paper is moved by 24/216 inch: `1B 4A 18` moves once, and `1B 33 18` sets it as the distance between lines.

## Open questions and notes

None recorded yet.

## Sources

- [IBM: List of IBM PPDS and Epson ESC/P control codes](https://www.ibm.com/support/pages/node/635833)
- [Wikipedia: Personal Printer Data Stream](https://en.wikipedia.org/wiki/Personal_Printer_Data_Stream)
