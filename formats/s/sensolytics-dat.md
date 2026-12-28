---
id: sensolytics-dat
name: "Sensolytics"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["dat"]
mime_types: []
platforms: []
developers: ["Sensolytics"]
first_released: "<=2009"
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

# Sensolytics

Text files with scans and electrochemical measurements from the microscopes of Sensolytics. Each line has one point with its place and the measured values.

## How to recognise it

The first line starts with `# Sensolytics: `.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads pictures, spectra over an area and some curves |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [sensolytics.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/sensolytics.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org gave nothing, the maker's site sensolytics.de offers no program, and the web archive's list for it has none.

## Related formats

None known.

## Technical specification

From Gwyddion's source. No second reader was found.

The first line has a code for the kind of experiment, such as 1.2 for a picture or 3.13 for spectra over an area. More header lines follow, each with `#`, a name, a colon and a value. The unit can stand in square brackets after the name.

| Name | Meaning |
|---|---|
| `X-Length`, `Y-Length` | size of the area |
| `X-Inkrement`, `Y-Inkrement` | step in code 1 files, with this German spelling |
| `X-Increment`, `Y-Increment` | step in code 3 files |
| `Lines` | height, in code 1 files |
| `Rows` | number of steps in a line, in code 1 files. The width is one more |

The last header line has the names and units of the columns, with commas between them. In code 1 files it only covers the six columns with coordinates. The channels are then named in lines such as `Channel 1 Name` and `Channel 1 Unit`.

The points do not have to be in order. A program has to use their x and y to place them.

## Open questions and notes

None recorded yet.

## Sources

- Date: [sensolytics.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/sensolytics.c)
