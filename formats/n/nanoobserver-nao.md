---
id: nanoobserver-nao
name: "NanoObserver NAO"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["nao"]
mime_types: []
platforms: []
developers: ["Concept Scientific Instruments"]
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

# NanoObserver NAO

Scans from a scanning probe microscope named NanoObserver. The file is a ZIP archive with settings as XML and one file for each measured channel.

## How to recognise it

A ZIP archive that contains `Scan/Measure.xml` or, in later files, `NAO_v133.txt`.

## Versions and variants

| Version | Files in the archive |
|---|---|
| 1.23 | `Scan/Measure.xml`, `Scan/Streams.xml`, values in `Scan/Data/` |
| 1.33 | `NAO_v133.txt`, `Data/Imaging.xml` or `Data/Spectro.xml`, values in `Data/Streams/` |

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [nanoobserver.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/nanoobserver.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched on 28 December 2026 for the name, and the maker's site was looked at as it is now and as it was in 2010 and 2013. It describes the microscope and offers no program.

## Related formats

None known.

## Technical specification

From Gwyddion's source. No second reader was found.

The name of a file with values has the name of the channel and `_Left` or `_Right` for the two directions of the scan. Numbers are little-endian:

1. width, height and number of stored lines, 4 bytes each
2. for each line: its number, 4 bytes, and then the values as 32-bit floats

Line 0 is the bottom one.

## Open questions and notes

None recorded yet.

## Sources

- Maker: [the maker's site in 2013](http://web.archive.org/web/20130527010850/http://www.csinstruments.eu:80/), archive copy
- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS)
- [nanoobserver.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/nanoobserver.c)
