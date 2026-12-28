---
id: star-jj-100
name: "Star JJ-100 printer raster"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["Star"]
first_released: "<=1992"
date_basis: "sourced limit: a price list of April 1992"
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

# Star JJ-100 printer raster

Print data of the Star JJ-100, a printer for the Japanese market with 360 dpi. The file is the list of commands that the printer gets: bands of 48 rows, stored column by column.

## How to recognise it

There is no fixed signature. The pictures are in commands of the form `ESC bP,48,` with 4 digits and a full stop.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| No program that shows the data was found. [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/japanese/gdevj100.c) | writes it (device `jj100`) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [gdevj100.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/japanese/gdevj100.c): the driver

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Fujitsu FMPR printer raster](../f/fujitsu-fmpr.md): another Japanese printer with columns of dots
- [Star Gemini-10X printer graphics](../g/gemini-10x-printer-graphics.md): an older Star printer

## Technical specification

From Ghostscript's driver. No second reader was found.

| Bytes | Meaning |
|---|---|
| `ESC P`, `ESC G`, `ESC T16` | start: proportional mode, steps of 1/180 inch, 16 steps for each line |
| 1F (hex) + 1 byte | go down; the byte is 16 plus the number of lines, at most 15 |
| `ESC F` + 4 digits | place the head, in units of 2 columns |
| `ESC bP,48,nnnn.` | *nnnn* columns follow, 6 bytes for each |
| 0D (hex) | end of the band |
| 0C (hex) | end of the page |

A column of 48 dots has 6 bytes from top to bottom. The LOWEST bit of each byte is the top dot.

## Open questions and notes

- For an empty stretch the driver adds one line for the band just printed and one for each empty band.

## Sources

- Date: [micom BASIC, April 1992](https://archive.org/details/micomBASIC_1992-04) (Japanese), with the printer in a price list
- [gdevj100.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/japanese/gdevj100.c)
