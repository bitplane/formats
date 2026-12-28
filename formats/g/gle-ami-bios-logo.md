---
id: gle-ami-bios-logo
name: "GLE (AMI BIOS logo)"
also_known_as: ["AMI BIOS Energy Star logo"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["PC firmware"]
developers: ["American Megatrends"]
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
needs: ["date", "samples", "original software"]
---

# GLE (AMI BIOS logo)

A small picture in two colours, stored inside the start-up program (BIOS) of PCs with an AMI BIOS. It holds the "Energy Star" logo. The large pictures over the full screen are usually PCX files there.

## How to recognise it

The first three bytes are `GLE` (`47 4C 45`). In the files known to the author of the description, the fourth byte is 1. A picture of the usual size has 470 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| The converter on the [Just Solve page](http://fileformats.archiveteam.org/wiki/GLE) | a short C program, given in full, that writes the picture as XPM |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Just Solve the File Format Problem: GLE](http://fileformats.archiveteam.org/wiki/GLE): all fields, and the source of a converter

## Samples

None recorded yet.

## Original software

Not found. The picture is part of the BIOS of a board. The titles of archive.org were searched for "AMI" and "AMIBIOS"; only a [collection of update programs of American Megatrends](https://archive.org/details/amibios-and-aptio-ami-firmware-update-utility) was found. Whether any of its files has the logo is not known.

## Related formats

- [Award BIOS logo](../a/award-bios-logo.md): the logo in the BIOS of another maker. Its version 1 stores the pixels in the same order, but gives colours to each cell

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | `GLE` |
| 3 | 1 | always 1 in the known files; the meaning isn't known |
| 4 | 1 | width in cells of 8 pixels, usually 11 |
| 5 | 1 | height in cells of 14 rows, usually 3 |
| 6 | 1 | colour for pixels that are 1, usually 10 (light green) |
| 7 | 1 | colour for pixels that are 0, usually 0 (black) |
| 8 | width × height × 14 | the pixels |

The two colours are numbers from the 16 colours of a CGA card.

The pixels are stored cell by cell, from left to right and then from top to bottom. A cell has 14 bytes, one for each row from the top. The highest bit is the leftmost pixel. Nothing is packed.

## Open questions and notes

- A search of public code found no other reader.

## Sources

- Date: no source
- [Just Solve the File Format Problem: GLE](http://fileformats.archiveteam.org/wiki/GLE)
