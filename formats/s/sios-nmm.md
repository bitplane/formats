---
id: sios-nmm
name: "SIOS nanomeasuring machine profiles"
also_known_as: ["NMM XYZ"]
kinds: ["scientific or geospatial"]
extensions: ["dsc", "dat"]
mime_types: []
platforms: []
developers: ["SIOS"]
first_released: "<=2016"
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

# SIOS nanomeasuring machine profiles

Scans from a nanomeasuring machine, an instrument by the company SIOS that moves the sample and measures its position very exactly. A scan is a folder of text files: one describes the whole, and each line of the scan has two more.

## How to recognise it

The first line of the `.dsc` file is a row of 42 hyphens, the second one is `Scan procedure description file`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |
| [SurfaceTopography](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/NMM.py) | reads, from a ZIP archive with all files. Part of its code was written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [nmmxyz.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/nmmxyz.c), Gwyddion's reader, in a copy of its source on GitHub
- [NMM.py](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/NMM.py), the reader of SurfaceTopography

## Samples

None recorded yet.

## Original software

Not found. Archive.org has nothing, and the maker's [software page](https://www.sios-precision.com/en/products/metrology-software) and [download page](https://www.sios-precision.com/en/download) have only data sheets and drawings. The [support page of 2015](http://web.archive.org/web/20151107231637/http://www.sios-de.com:80/?page_id=100) in the web archive offers no download either.

## Related formats

None known.

## Technical specification

From Gwyddion's source. All files are text.

**Main file** (`name.dsc`). Rows of hyphens divide it into numbered parts. The lines have a name, a colon and a value, some with a unit in square brackets. The part `Scan field` has the number of scans and lines, the length of a line, the width of the field, the distances of points and lines (the word is spelled `beetween`) and the angle.

**One line of the scan** is a pair of files with a number in the name, a `.dsc` and a `.dat` file. After a row of hyphens the `.dsc` file has one row for each channel with five parts, divided by ` : `:

1. number, from 0
2. date
3. short name, such as `Lx`, `Ly`, `Lz`
4. number of points
5. long name

The `.dat` file has the values, one column for each channel. `Lx` and `Ly` are the measured position in metres, so the points do not lie on an exact grid. A program has to work out a picture from them.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS)
- [nmmxyz.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/nmmxyz.c)
- [NMM.py](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/NMM.py)
