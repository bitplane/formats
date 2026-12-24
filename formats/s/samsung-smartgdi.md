---
id: samsung-smartgdi
name: "Samsung SMART printer data (SmartGDI)"
also_known_as: ["SmartGDI", "SMART"]
kinds: ["raster"]
extensions: ["prn"]
mime_types: []
platforms: ["Samsung laser printers"]
developers: ["Samsung"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Samsung SMART printer data (SmartGDI)

Black-and-white pages for Samsung laser printers that leave the drawing to the computer. Lines of text in the style of HP's PJL set the paper. The page follows as packed bands.

## How to recognise it

Near the start is the text `@PJL ENTER LANGUAGE = SMART`, followed by lines that begin with `$PJL`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Ghostscript, devices `gdi` and `samsunggdi` | write |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Ghostscript, [`gdevgdi.c`](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/gdevgdi.c): the writer, with the kinds of packing

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Canon CAPT printer data](../c/canon-capt.md): the same idea from Canon
- [PCL raster / Printer Command Language](../p/pcl-raster-printer-command-language.md): PCL, the language that PJL comes with

## Technical specification

**Text at the start**, each line ended by `0D 0A`: `1B` and `%-12345X`, `@PJL SET` lines for paper, darkness and toner saving, `@PJL ENTER LANGUAGE = SMART`, `$PJL JOB START`, `$PJL RESOLUTION = 600` (or 300), `$PJL COPIES`, `$PJL PAGE` with the paper size, and `$PJL BITMAP START`. After the bands come `$PJL PRINT 4` and some closing lines.

**Bands:** 128 lines each at 600 dots per inch and 256 at 300. A line has 4,768 dots for A4 or 4,928 for Letter, and half of that at 300. Each band starts with 12 bytes, high byte first:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size of the packed data plus 8 |
| 4 | 2 | number of the band |
| 6 | 1 | packing: 0 none, 3 TIFF, 4 scan line, 6 changed TIFF |
| 7 | 1 | 0 |
| 8 | 2 | height in lines |
| 10 | 2 | width in dots |

One bit is one dot, the highest bit is the leftmost, and a set bit is black.

**Packing 6**, which the driver uses: each line is packed by itself.

| Start (hex) | Meaning |
|---|---|
| 00 to 3F | value + 1 bytes follow as they are |
| 40 to 7F | the next byte 129 − value times (2 to 65) |
| 8000 to BFFF, two bytes | value − 8000 + 1 bytes follow as they are |
| C000 to FFFF, two bytes | the next byte 10001 − value times |

The data of a band is filled with zeros up to a multiple of four bytes.

**Packing 4** stores runs of black dots, each by its length and its distance from the run before, in 2, 4 or 6 bytes. The code for it is in the driver but isn't used.

## Open questions and notes

- The names of the kinds of packing are those of the driver. Kind 3 isn't written, so its details aren't known here.

## Sources

- Date: no source
- [`gdevgdi.c`](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/gdevgdi.c)
