---
id: okidata-microline-600cl
name: "Okidata Microline 600CL printer raster"
also_known_as: ["Microline 620CL", "IPL mode"]
kinds: ["raster image"]
extensions: []
mime_types: []
platforms: ["Okidata Microline 600CL and 620CL printers"]
developers: ["Oki"]
first_released: "<=1998"
date_basis: "sourced limit: Ghostscript's driver is dated 14 March 1998"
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

# Okidata Microline 600CL printer raster

Print data of the Okidata Microline 600CL and 620CL printers in their own "IPL" mode. The file is the list of commands that the printer gets. Each row holds only the bytes that differ from the row above.

## How to recognise it

A job begins with the bytes `1B 2F F2` and ends with `1B 2F FE` (hex).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| No program that shows the data was found. [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/japanese/gdevml6.c) | writes it (device `ml600`) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [gdevml6.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/japanese/gdevml6.c): the driver, by N. Tagawa
- [gdevml6.txt](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/japanese/doc/gdevml6.txt): notes on it, in Japanese

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PCL raster / Printer Command Language](../p/pcl-raster-printer-command-language.md): its packing 3 stores rows in the same way

## Technical specification

From Ghostscript's driver. No second reader was found. Commands are `ESC |`, a code byte and a 2-byte count, and the data. All values here are hex, and numbers have the high byte first.

| Code | Data | Meaning |
|---|---|---|
| A0, A1, A2 | 01 | sent at the start of the page |
| A5 | 2 or 4 bytes | resolution: `012C` = 300 dpi, `0258` = 600 dpi, `0258 04B0` = 600 × 1200 dpi |
| F1 | 12 bytes | sent at the start of the page |
| A6 | 1 byte | how the next rows are stored: 00 plain, 03 as differences; 02 comes before a jump |
| A4 | row (2 bytes), then `00 00` | jump down to a row, counted in 1/300 inch |
| A7 | the bytes of a row | one row |

The byte 0C ends the page. A job begins with `ESC /` F2 and ends with `ESC /` FE.

**A row stored as differences** is a list of changes. The top 3 bits of the first byte are the number of new bytes minus 1. The low 5 bits are the number of bytes to skip; when all 5 are set, more bytes follow and are added, up to and including the first that is less than FF. Then come the new bytes. Skipped bytes stay as they were in the row above.

## Open questions and notes

- The count in the table has 2 bytes. In the commands with codes A0 to A6 the driver writes the low byte first, but in A7 the high byte first.

## Sources

- [gdevml6.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/japanese/gdevml6.c)
- [gdevml6.txt](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/japanese/doc/gdevml6.txt)
