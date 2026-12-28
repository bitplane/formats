---
id: costar-labelwriter
name: "CoStar and Dymo LabelWriter raster"
also_known_as: ["Dymo LabelWriter print data"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["CoStar"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "samples", "documentation", "software that opens it"]
---

# CoStar and Dymo LabelWriter raster

Print data of CoStar's LabelWriter label printers. The Dymo LabelWriter printers use the same commands. The file is the list of commands that the printer gets: plain rows of black and white dots, without packing.

## How to recognise it

`ESC D` with one byte for the width comes before the first row, and each row starts with the byte 16 (hex). Jobs from CUPS begin with 100 ESC bytes and `ESC @`.

## Versions and variants

None are known, apart from the resolution: Ghostscript has 128 dpi for the LabelWriter II Plus and 204 dpi for the LabelWriter XL.

## What opens it

| Program | What it does |
|---|---|
| No program that shows the data was found. [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdevcslw.c) | writes it (devices `coslw2p` and `coslwxl`) |
| [CUPS](https://github.com/OpenPrinting/cups/blob/c65997923d90a2b79220d39440f80e842c335927/filter/rastertolabel.c) | its label driver writes it for the Dymo LabelWriter 300 series |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [gdevcslw.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdevcslw.c): driver by Mike McCauley
- [rastertolabel.c](https://github.com/OpenPrinting/cups/blob/c65997923d90a2b79220d39440f80e842c335927/filter/rastertolabel.c): the label driver of CUPS, printer type `DYMO_3x0`

## Samples

None recorded yet.

## Original software

- [Dymo Label Software 4.2.1](https://archive.org/details/dymo-label-software-v4.2.1-win-95-nt) (2001), for Windows 95 and NT
- [Drivers for the LabelWriter 300 and 400 series](https://archive.org/details/dymo-label-writer-300-and-400-series-win-98-me-2000-xp) (2002), for Windows 98 to XP

None of them was opened for this page.

## Related formats

- [CPCL (Comtec Printer Control Language)](../c/cpcl-comtec-printer-control-language.md) and [Zebra TTP font and logotype](../z/zebra-ttp-kiosk-printer-font-logo.md): other label printers
- [Practical Automation ATX and ITK printer raster](../p/practical-automation-atx.md): a ticket and label printer

## Technical specification

From the two drivers, which agree.

| Bytes | Meaning |
|---|---|
| `ESC D` + 1 byte | number of bytes in each row; at most 56 in Ghostscript's driver |
| 16 (hex) + the row | one row of dots |
| `ESC f 01` + 1 byte | go down this many empty rows, at most 255 |
| `ESC E` | end of the label, feed it out |

A 1 bit is a black dot. The highest bit is the left one. CUPS also sends `ESC L` with the length of the label in rows (2 bytes, high byte first), `ESC c`, `d`, `e` or `g` for the strength, and `ESC q1` or `q2` for the roll.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [gdevcslw.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdevcslw.c)
- [rastertolabel.c](https://github.com/OpenPrinting/cups/blob/c65997923d90a2b79220d39440f80e842c335927/filter/rastertolabel.c)
