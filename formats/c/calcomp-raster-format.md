---
id: calcomp-raster-format
name: "CalComp raster format (CCRF)"
also_known_as: ["CCRF", "Calcomp CRF"]
kinds: ["raster"]
extensions: ["crf", "ccrf", "prn"]
mime_types: []
platforms: []
developers: ["CalComp"]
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
needs: ["date", "samples", "second reader", "software that opens it"]
---

# CalComp raster format (CCRF)

A stream of dots for the colour plotters of CalComp. The picture is sent three times, once for each printing colour.

## How to recognise it

The first byte is `02`. Then comes `1B 4B` for a row with dots, or `0A` for each empty row.

## Versions and variants

The user's manual of Image Alchemy tells several forms apart. It writes black and white, or CMYK with one bit for each colour.

| Type | For | Packing |
|---|---|---|
| 0 | printers with thermal transfer | none |
| 1 | the same | leaves out white space |
| 2 | the same | run-length |
| 6, 7, 8 | electrostatic plotters; "CCRF" | units of 8, 16 or 32 bits |
| 46, 47, 48 | ink-jet plotters; "Interleaved CCRF" | units of 8, 16 or 32 bits |
| 49 | the same | Zip |

The numbers are those of Image Alchemy. Ghostscript's data, described below, has no packing. Which of these types it matches was not found.

## What opens it

| Program | What it does |
|---|---|
| Image Alchemy | writes them, says its manual (closed) |
| No program that shows the data was found. [Ghostscript](https://www.ghostscript.com/) | its driver `ccr` writes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [gdevccr.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdevccr.c), Ghostscript's writer, by Ernst Muellner
- [Image Alchemy user's manual, version 1.11](https://archive.org/details/manualzilla-id-5894277), Handmade Software, 1998, page 111: the kinds of data and the printers, without the layout

## Samples

None recorded yet.

## Original software

There is no original program: the data was made by printer drivers and read by CalComp's printers and plotters.

## Related formats

None known.

## Technical specification

From Ghostscript's source, which only writes the format. No reader was found.

| Bytes | Meaning |
|---|---|
| `02` | start of the file |
| `0A` | empty row |
| `1B 4B`, size, dots | row. The size has 16 bits, highest byte first |
| `0C` | next colour |
| `04` | end of the file |

The rows of all yellow dots come first, then magenta, then cyan. A bit is a dot, and the left one is the highest bit. A row stops after its last byte with dots. The file doesn't say how wide the picture is or how many dots there are per inch; Ghostscript takes 300 per inch and a page of 11.7 × 16.5 inches unless told otherwise.

## Open questions and notes

- The name CCRF and the ending `.crf` come from Ghostscript's text and from the list of the program Konvertor. Image Alchemy's manual gives `.crf`, `.ccrf` and `.prn`. It is not known whether all of them mean the same layout.

## Sources

- Date: no source
- [gdevccr.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdevccr.c)
- [Image Alchemy user's manual, version 1.11](https://archive.org/details/manualzilla-id-5894277), Handmade Software, 1998
