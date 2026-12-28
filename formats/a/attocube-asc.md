---
id: attocube-asc
name: "Attocube ASC"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["asc"]
mime_types: []
platforms: []
developers: ["Attocube Systems"]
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

# Attocube ASC

Pictures from the scanning probe microscopes of Attocube Systems, written as text. The first line names the program Daisy.

## How to recognise it

The first line starts with `# Daisy ` and says `frame view snapshot` or `saved frame`. The extension is `.asc`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [attocube.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/attocube.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for the maker and the web for its program Daisy. The [maker's site](https://www.attocube.com/en/ressources/services-and-support) offers no download on the pages looked at.

## Related formats

- [SPIP ASCII](../s/spip-ascii.md): another text format with the same extension

## Technical specification

From Gwyddion's source. No second reader was found.

The second line holds the date and time. Then come lines of the form `# key: value`:

| Key | Contents |
|---|---|
| `x-pixels`, `y-pixels` | width and height in pixels |
| `x-length`, `y-length` | size of the area |
| `x-unit`, `y-unit`, `z-unit` | units |
| `x-offset`, `y-offset` | place of the area |
| `display` | name of the picture |
| `scanspeed` | speed |

The line `# Start of Data:` ends the header. The rest of the file holds width × height numbers as text, row after row.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS), version 2.18 (2009)
- [Gwyddion's list of formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [attocube.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/attocube.c)
