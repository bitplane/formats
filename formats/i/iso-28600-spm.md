---
id: iso-28600-spm
name: "SPM data transfer format (ISO 28600)"
also_known_as: ["ISO 28600:2011"]
kinds: ["scientific or geospatial"]
extensions: ["spm"]
mime_types: []
platforms: []
developers: []
first_released: "2011"
date_basis: "sourced: the year in the name of the standard"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "documentation"]
---

# SPM data transfer format (ISO 28600)

A text format from an international standard, meant to pass measurements between scanning probe microscopes of different makers. It can hold pictures and also single curves.

## How to recognise it

The first line is `ISO/TC 201 SPM data transfer format`. The extension is `.spm`, which several other formats of this kind use too.

## Versions and variants

The header says which of four kinds the file is: `MAP_SC` and `MAP_MC` are pictures with one or more channels, `SPEC_SC` and `SPEC_MC` curves with one or more channels.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [iso28600.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/iso28600.c), Gwyddion's reader, in a copy of its source on GitHub
- ISO 28600:2011 is the standard. ISO sells it; it was not read for this page

## Samples

None recorded yet.

## Original software

This is a standard for exchange between the programs of many makers, so there is no single original program.

## Related formats

None known.

## Technical specification

From Gwyddion's source. No second reader was found.

The meaning of a header line is given by its number, not by a name. Some of the lines, counted from 1:

| Line | Contents |
|---|---|
| 1 | the signature |
| 8 | kind of file, as above |
| 9 to 15 | year, month, day, hour, minute, second, hours ahead of world time |
| 17 | kind of scan: regular or irregular points |
| 24, 25 | number of points in x and y |
| 26, 27 | their units |
| 28, 29 | size of the area in x and y |
| 65 | name of the sample |
| 69, 70 | name and unit of the channel, in files with one |
| 94 | number of channels, in files with more |
| from 95 | name, unit and note of each channel |

A line with fixed text as a label stands between the groups, such as line 16, `scan information`.

The values follow as text, with commas, spaces or line ends between them. With more channels, all values of one point stand together. The last line is `end of experiment`.

## Open questions and notes

None recorded yet.

## Sources

- Date: [iso28600.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/iso28600.c)
