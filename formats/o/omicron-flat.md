---
id: omicron-flat
name: "Omicron flat"
also_known_as: ["flat file format"]
kinds: ["scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: ["Omicron"]
first_released: "<=2009"
date_basis: "sourced limit: Gwyddion's news list, which says when the reader was added"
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

# Omicron flat

An exchange format of Omicron for scans and spectra. One file holds one channel with all its settings. The names end in `_flat`, such as `.Z_flat` or `.I_flat`.

## How to recognise it

The first eight bytes are `FLAT0100`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [omicronflat.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/omicronflat.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

The control programs came with the instruments. Not found: the titles on archive.org gave nothing, and the web archive's lists for omicron.de, omicron-instruments.com and omicron-nanotechnology.com have no program.

## Related formats

- [Omicron SCALA](../o/omicron-scala.md): the scans of the same maker

## Technical specification

From Gwyddion's source. No second reader was found. Numbers are little-endian. Texts have 2 bytes per character and their length in front.

The parts of the file follow each other in this order:

1. `FLAT0100`
2. the axes. Each has a name, a parent, a unit, a number of clock ticks, and the real value of the first tick and of a step. An axis can be mirrored; it then has the way forward and the way back one after the other
3. the channel: name, unit and the function that turns whole numbers into real values, with its parameters
4. who made the file and when
5. the values, signed 32-bit numbers
6. places of single spectra
7. the names and values of all settings of the experiment

If the scan has mirrored axes, a program has to split the values into one picture for each direction.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS)
- [omicronflat.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/omicronflat.c)
