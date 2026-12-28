---
id: wrust-nanometrology
name: "WRUST Department of Nanometrology"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["dat"]
mime_types: []
platforms: []
developers: []
first_released: "<=2021"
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

# WRUST Department of Nanometrology

Text files with scans, from the Department of Nanometrology at WRUST. The names in the header are Polish.

## How to recognise it

The first line is `[Nazwa Systemu]` (name of the system).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [wrustfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/wrustfile.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org and the names of projects on GitHub were searched for the name of the department. The web archive's index did not answer for the department's site, nanometrologia.pwr.wroc.pl.

## Related formats

None known.

## Technical specification

From Gwyddion's source. No second reader was found. The header has pairs of lines: a name in square brackets, then its value.

| Name | Meaning |
|---|---|
| `Liczba Linii` | number of lines |
| `Liczba Kolumn` | number of columns; if it is missing, the same as the lines |
| `RasterX`, `RasterY` | voltage range of the scanner |
| `Czulosc Piezoaktuatora Z` | how far the scanner moves in z for a volt |
| `Rodzaj Obrazka` | kind of picture |

The values follow after `[Dane]`, with semicolons between them. For the size of the area, the range is multiplied by the movement per 100 volts and by 10. Gwyddion's source explains this with an extra factor of 1/10 in the electronics.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS)
- [wrustfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/wrustfile.c)
