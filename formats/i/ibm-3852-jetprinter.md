---
id: ibm-3852-jetprinter
name: "IBM 3852 Jetprinter raster"
also_known_as: ["IBM Color Jetprinter"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["IBM"]
first_released: "<=1984"
date_basis: "sourced limit: an IBM manual of May 1984 names the printer"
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

# IBM 3852 Jetprinter raster

Print data of the IBM 3852 Jetprinter, a colour ink printer with 84 dpi. The file is the list of commands that the printer gets. Each row of the picture has three rows of bits, one each for red, green and blue.

## How to recognise it

Each row begins with the bytes `1B 5B 4F` (`ESC [O`), 2 bytes of length and `80 1F 00 54 54`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| No program that shows the data was found. [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdev3852.c) | writes it (device `jetp3852`) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [gdev3852.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdev3852.c): the driver, by Kevin M. Gift

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [IBM 23XX printer raster](../i/ibm-23xx-printer-raster.md): other IBM printers

## Technical specification

From Ghostscript's driver. No second reader was found.

| Bytes | Meaning |
|---|---|
| `ESC @` | start |
| `ESC e` + 1 byte | go down this many empty rows |
| `ESC [O` + 2 bytes | one row; the 2 bytes give the length of what follows, low byte first |
| 0C (hex) | end of the page |

The data of a row are the five bytes `80 1F 00 54 54` and then three equal parts of one bit per dot: red, green and blue. The highest bit is the left dot. A 1 bit means that the colour is there, so three 1 bits are white paper and three 0 bits are black. The driver writes 80 bytes, or 640 dots, for each colour.

## Open questions and notes

- What the five bytes mean is not said in the driver.

## Sources

- [gdev3852.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdev3852.c)
- Date: [Introducing the IBM 3270 Personal Computer/G and /GX Workstations](https://archive.org/details/bitsavers_ibmpc3270GtheIBM3270PersonalComputerGandGXWorkstat_12390554), May 1984, which names the IBM 3852 Color Ink Jet Printer
