---
id: practical-automation-atx
name: "Practical Automation ATX and ITK printer raster"
also_known_as: ["ATX-23", "ATX-24", "ATX-38", "ITK-24i", "ITK-38"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["Practical Automation"]
first_released: "<=2003"
date_basis: "sourced limit: the user manual of the ATX 23/24"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "samples", "documentation", "software that opens it", "second reader"]
---

# Practical Automation ATX and ITK printer raster

Print data of the ATX label printers and ITK kiosk printers from Practical Automation. The file is the list of commands that the printer gets: rows of black and white dots, plain or packed.

## How to recognise it

There is no fixed signature. `ESC f` with 2 bytes, the length of the page, is the first command.

## Versions and variants

| Printer | Dots per inch | Dots in a row |
|---|---|---|
| ATX-23 | 203 | 576 |
| ATX-24, ITK-24i | 203 | 832 |
| ATX-38, ITK-38 | 300 | 2,400 |

## What opens it

| Program | What it does |
|---|---|
| No program that shows the data was found. [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdevatx.c) | writes it (devices `atx23`, `atx24`, `atx38`, `itk24i` and `itk38`) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [gdevatx.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdevatx.c): the driver
- [ATX 23/24 user's manual](https://archive.org/details/manualzilla-id-5760066), 2003: gives 203 dpi and rows of 576 and 832 dots, and the commands for asking the printer's state. It leaves the commands for pictures to the Windows driver
- [ITK user's manual](https://archive.org/details/manualzilla-id-5838140). It was not read for this page

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [CoStar and Dymo LabelWriter raster](../c/costar-labelwriter.md): another label printer

## Technical specification

From Ghostscript's driver. No second reader was found. Numbers of 2 bytes have the low byte first.

| Command | Meaning |
|---|---|
| `ESC f` + 2 bytes | page length in 1/100 inch, at least 300 |
| `ESC L` + 2 bytes | go down; the number is the count of empty rows plus 1 |
| `ESC d` + 2 bytes | one plain row; the number of bytes, then the bytes |
| `ESC x` + 1 byte | one packed row; the number of 2-byte words, then the data |
| `ESC e` | end of the page |

**Packed rows** have two kinds of code. A byte of 81 to FF (hex) is 80 plus *n*, and the next byte stands 2 × *n* times. A byte of 7F is followed by a byte *n* and 2 × *n* bytes that are copied. The highest bit of a byte is the left dot.

A set bit is black. A row has an even number of bytes, and pairs of zero bytes at its end are left out. A packed row has at most 510 bytes.

## Open questions and notes

None recorded yet.

## Sources

- Date: [ATX 23/24 user's manual](https://archive.org/details/manualzilla-id-5760066), version 1.03, dated 9/2/03
- [gdevatx.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdevatx.c)
