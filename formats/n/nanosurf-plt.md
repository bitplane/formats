---
id: nanosurf-plt
name: "Nanosurf PLT"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["plt"]
mime_types: []
platforms: ["Windows"]
developers: ["Nanosurf"]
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

# Nanosurf PLT

A text export of one scan from a Nanosurf microscope: a few header lines and then the values.

## How to recognise it

The first line starts with `#Channel:`. The next ones start with `#Frame  :`, `#Lines  :` and `#Points :`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [pltfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/pltfile.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

- [Easyscan 2, 3.10](https://www.nanosurf.com/hubfs/downloads/Easyscan%202/Online/Setup_Easyscan2_v3100.exe) (Nanosurf, Windows): controls the microscope
- [SPM S, 3.10](https://www.nanosurf.com/hubfs/downloads/SPM%20S/Online/Setup_SPM_S_v3100.exe) (Nanosurf, Windows)
- [All programs](https://www.nanosurf.com/en/software): the maker's page

Which of them write this format isn't known. None of them was opened for this page.

## Related formats

- [Nanosurf NID and EZD](../n/nanosurf-nid.md): the binary format of the same maker

## Technical specification

From Gwyddion's source. No second reader was found.

All header lines start with `#` and have a name, a colon and a value.

| Name | Value |
|---|---|
| `Channel` | name of the channel |
| `Points`, `Lines` | width and height |
| `XRange`, `YRange`, `ZRange` | size of the scan and range of the values, each with a unit |

The first line without `#` starts the values. They are decimal numbers in text form, row after row. Gwyddion takes them as they are, with the unit named in `ZRange`.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS)
- [pltfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/pltfile.c)
