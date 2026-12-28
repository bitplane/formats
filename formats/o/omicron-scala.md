---
id: omicron-scala
name: "Omicron SCALA"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["par", "tf0", "tb0", "sf0", "sb0"]
mime_types: []
platforms: []
developers: ["Omicron"]
first_released: "<=2006"
date_basis: "sourced limit: the copyright year in Gwyddion's reader"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "documentation"]
---

# Omicron SCALA

Scans from the tunnelling and atomic force microscopes of Omicron, made with its SCALA control program. A text file with settings lies next to one file for each channel and direction.

## How to recognise it

The `.par` file is text with comments behind `;`. Near its start stand the words `Omicron SPM Control` and `Parameter file for SPM data.`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [omicron.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/omicron.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

The control programs came with the instruments. Not found: the titles on archive.org gave nothing, and the web archive's lists for omicron.de, omicron-instruments.com and omicron-nanotechnology.com have no program.

## Related formats

- [Omicron flat](../o/omicron-flat.md): another format of this maker
- [Omicron STMPRG](../o/omicron-stmprg.md): an older format of this maker

## Technical specification

From Gwyddion's source. No second reader was found.

The `.par` file has lines `name: value ; comment`. The size of the scan in points and in nanometres is given once. Each channel then has a part that begins with `Topographic Channel` or `Spectroscopy Channel`. It has the direction (forward or backward), the lowest and highest stored value, the lowest and highest real value, the resolution, the unit and the name of the file.

| Extension | Contents |
|---|---|
| `.tf` and a number | picture, forward |
| `.tb` and a number | picture, backward |
| `.sf`, `.sb` and a number | spectra over an area, forward and backward |
| `.cs` and a number | single spectra, as text |

A picture file has only the values: signed 16-bit numbers with the high byte first, bottom row first. Real value = stored value × (highest real − lowest real) / (highest stored − lowest stored).

## Open questions and notes

None recorded yet.

## Sources

- Date: [omicron.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/omicron.c)
