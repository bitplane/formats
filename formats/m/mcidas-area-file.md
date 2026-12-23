---
id: mcidas-area-file
name: "McIDAS area file"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["area"]
mime_types: []
platforms: []
developers: ["University of Wisconsin-Madison (SSEC)"]
first_released: "1972"
date_basis: "sourced; first release of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# McIDAS area file

Weather satellite pictures for McIDAS, a program from the University of Wisconsin-Madison. An area file can hold a part of a satellite picture in several bands, with the position on the Earth and the meaning of the values.

## How to recognise it

Begins with `00 00 00 00 00 00 00 04` when big-endian. The files have no extension and are named `AREA` with four digits, such as `AREA0013`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Older layouts | before June 1985 | Not described | [SSEC](https://www.ssec.wisc.edu/mcidas/doc/misc_doc/area2.html) |
| Format 4 | June 1985 | The number has been 4 since then | [SSEC](https://www.ssec.wisc.edu/mcidas/doc/misc_doc/area2.html) |
| "New AREA format" | by February 1997 | Current description | [SSEC](https://www.ssec.wisc.edu/mcidas/doc/misc_doc/area2.html) |

## What opens it

| Program | What it does |
|---|---|
| McIDAS | the original program |
| Pillow | reads big-endian files with 8, 16 or 32 bits per value, first band only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [New AREA Format Information](https://www.ssec.wisc.edu/mcidas/doc/misc_doc/area2.html), by the makers
- [McIDAS on Wikipedia](https://en.wikipedia.org/wiki/McIDAS)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

A file has six blocks: directory, navigation (position on the Earth), calibration, a block for the user's own data, the picture, and a list of changes made. The directory is 256 bytes, 64 numbers of 32 bits:

| Number | Meaning |
|---|---|
| 1 | 0 if the file is valid |
| 2 | format, always 4 |
| 3 | which satellite and sensor |
| 4, 5 | date and time |
| 9, 10 | height and width |
| 11 | bytes per value: 1, 2 or 4 |
| 14 | number of bands |
| 15 | extra bytes in front of every row |
| 19 | which bands are there |
| 25–32 | comment |
| 34, 35, 63 | where the picture, the navigation and the calibration begin |

## Open questions and notes

- Pillow reads one band of 8, 16 or 32 bits
- other widths raise an error

## Sources

- Date: <https://en.wikipedia.org/wiki/McIDAS>
- [pillow: `src/PIL/McIdasImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/McIdasImagePlugin.py)
- [New AREA Format Information](https://www.ssec.wisc.edu/mcidas/doc/misc_doc/area2.html)
