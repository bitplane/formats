---
id: nanonics-nan
name: "Nanonics NAN"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["nan"]
mime_types: []
platforms: []
developers: ["Nanonics"]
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

# Nanonics NAN

Scans from the probe microscopes of the company Nanonics, with a text header and 16-bit values.

## How to recognise it

The first line is `NAN File`, the second one starts with `-Start Header-`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [nanonics.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/nanonics.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched; the maker's site is closed, and the web archive's list of nanonics.co.il has no program.

## Related formats

None known.

## Technical specification

From Gwyddion's source. No second reader was found.

The file header goes from `-Start Header-` to `-End Header-`. It has values `name = value`, divided by commas.

| Name | Meaning |
|---|---|
| `HeaderLength` | length of this header |
| `DataLength` | length of one channel with its own header |
| `ReF`, `ReS` | points per line, number of lines |
| `WSF`, `WSS` | size of the scan in micrometres |
| `Number of channels` | number of channels |

Each channel has a small header from `-Start Channel Header-` to `-End Channel Header-` with the name (`CHN`), the unit (`CHU`) and the highest and lowest value (`CMX`, `CMN`).

The values follow as signed 16-bit numbers, high byte first. Each line is stored twice: first the way forward, then the way back. The way back is in the order of measuring, so it has to be turned round.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS)
- [nanonics.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/nanonics.c)
