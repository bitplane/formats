---
id: tektronix-4695
name: "Tektronix 4695 and 4696 printer raster"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["Tektronix"]
first_released: "<=1983"
date_basis: "sourced limit: the manual of the 4105 terminal, September 1983, names the 4695"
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

# Tektronix 4695 and 4696 printer raster

Print data of the Tektronix 4695 and 4696 colour ink printers. The file is the list of commands that the printer gets. Four rows are printed at once, each with up to four inks.

## How to recognise it

There is no fixed signature. Rows begin with `ESC I` and four characters.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| No program that shows the data was found. [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdevtknk.c) | writes it (devices `tek4696` and others of this family) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [gdevtknk.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdevtknk.c): the driver, by Karsten Spang

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Tektronix 4693D printer raster](../t/tektronix-4693d.md): a later Tektronix printer
- [Sixel](../s/sixel.md): another printer format that prints several rows at once

## Technical specification

From Ghostscript's driver. No second reader was found.

A piece of a row is `ESC I`, one character, three digits with the number of bytes, and the bytes. The character is the digit `0` plus the row within the group of four (0–3) plus 4 times the ink:

| Ink | Number |
|---|---|
| black | 0 |
| magenta | 1 |
| yellow | 2 |
| cyan | 3 |

One bit stands for one dot, the highest bit on the left. Zeros at the end of a row are left out, and an ink with no dots in the row isn't sent. `ESC A` moves the paper down after each group of four rows. A page ends with five line feeds on roll paper, else with a form feed.

## Open questions and notes

- Values of 10 to 15 give the characters `:` to `?`, which follow `9` in ASCII.

## Sources

- Date: [Tektronix 4105 Programmers Reference](https://archive.org/details/bitsavers_tektronix4rRefSep83_11014995), September 1983: the terminal works with the 4695 Color Graphics Copier
- [gdevtknk.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdevtknk.c)
