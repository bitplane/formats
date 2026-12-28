---
id: kla-zeta-zmg
name: "KLA Zeta ZMG"
also_known_as: ["Zeta Instruments ZMG"]
kinds: ["scientific or geospatial"]
extensions: ["zmg"]
mime_types: []
platforms: []
developers: ["Zeta Instruments"]
first_released: "<=2024"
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

# KLA Zeta ZMG

Height pictures from optical microscopes by Zeta Instruments, a maker that later belonged to KLA.

## How to recognise it

The file starts with the text `Zeta-Instruments_Zeta3D_file_type = `. The extension is `.zmg`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |
| [surfalize](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/surfalize/file/zmg.py) | reads |
| [SurfaceTopography](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/ZMG.py) | reads. Part of its code was written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [zmgfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/zmgfile.c), Gwyddion's reader, in a copy of its source on GitHub
- [zmg.py](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/surfalize/file/zmg.py), the reader of surfalize

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched for programs for optical profilers. The maker's page at KLA was read and offers no program, and the web archive's list of zetainstruments.com has no program either.

## Related formats

None known.

## Technical specification

From the first two readers above. Numbers are little-endian.

| Offset | Size | Contents |
|---|---|---|
| 0 | 85 | signature and text |
| 85, 89 | 4 each | width and height |
| 97, 101 | 4 each | width and height of a pixel in micrometres, floating point |
| 105 | 4 | height of one step in micrometres, floating point |
| 117 | 4 | length of the comment |
| 131 | 68 | name of the recipe |
| 205 | | comment |

The heights follow the comment: 16 bits each, row by row. More pictures come after them, such as a photo. Their sizes are not clear.

## Open questions and notes

Gwyddion always starts the heights at offset 505, which fits a comment of 300 bytes. The other two readers use the stored length. surfalize reads the heights as signed numbers, the other two as unsigned.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS)
- [zmgfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/zmgfile.c)
- [zmg.py](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/surfalize/file/zmg.py)
