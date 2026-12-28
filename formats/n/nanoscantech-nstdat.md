---
id: nanoscantech-nstdat
name: "NanoScanTech NSTDAT"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["nstdat"]
mime_types: []
platforms: []
developers: ["NanoScanTech"]
first_released: "<=2012"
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

# NanoScanTech NSTDAT

Scans, curves and spectra from the probe microscopes of the company NanoScanTech. The file is a ZIP archive with one numbered part for each data set.

## How to recognise it

A ZIP archive whose files are named `0.lsdlsd`, `1.lsdlsd` and so on.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [nanoscantech.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/nanoscantech.c), Gwyddion's reader, in a copy of its source on GitHub
- [NSpec manual](https://www.nanoscantech.com/raw/files/art_files/nspec_manual_en.pdf) (NanoScanTech). It was not opened for this page

## Samples

None recorded yet.

## Original software

Not found. The maker's [page on NSpec](https://www.nanoscantech.com/en/products/software/), the program of all its microscopes, has a manual but no program. archive.org and the web archive's list of the site were searched too.

## Related formats

None known.

## Technical specification

From Gwyddion's source. No second reader was found.

The first line of a part names its kind:

| First line | Contents |
|---|---|
| `2d` | curves |
| `3d` | a picture |
| `4d` | a spectrum at every point |

Lines with settings follow, such as the units of the axes and the limits of the plot. Text is in UTF-8 if the part begins with a byte order mark, else in the Windows code page 1251 for Cyrillic.

The line `[BeginOfItem]` starts the values. They are either text, with x, y and value on each line, or binary: each row then has a 4-byte count and that many 64-bit floats, low byte first.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS)
- [nanoscantech.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/nanoscantech.c)
