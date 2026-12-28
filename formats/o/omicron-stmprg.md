---
id: omicron-stmprg
name: "Omicron STMPRG"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: ["Omicron"]
first_released: "~1989"
date_basis: "the years 1989\u20131992 for the program STMPRG in the notes of Gwyddion's reader"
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

# Omicron STMPRG

Tunnelling microscope scans from STMPRG, an early control program by Omicron. Each scan is a pair of files: one with settings, whose name starts with `tp`, and one with values, whose name starts with `ta`.

## How to recognise it

The settings file starts with `MPAR`. The names have no usual extension.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [stmprg.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/stmprg.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

The control programs came with the instruments. Not found: the titles on archive.org gave nothing, and the web archive's lists for omicron.de, omicron-instruments.com and omicron-nanotechnology.com have no program.

## Related formats

- [Omicron SCALA](../o/omicron-scala.md): a later format of the same maker

## Technical specification

From Gwyddion's source. No second reader was found. Numbers are big-endian.

After `MPAR` the settings file has three parts:

| Size | Contents |
|---|---|
| 60 | the field: start in x and y, size in x and y (both in ångström), steps, points, lines, angle, and the size of one step of the converters in x, y and z |
| 224 | settings of the control loop and the kind of each channel |
| 268 | version, date, comment, name of the user, name of the macro file |

The value file has unsigned 16-bit numbers, points × lines of them. Gwyddion multiplies each by the z step and by 0.00001. A comment in its source doubts this factor. The settings tell whether the first channel is height or current.

## Open questions and notes

None recorded yet.

## Sources

- Date: [stmprg.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/stmprg.c)
