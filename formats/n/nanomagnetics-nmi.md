---
id: nanomagnetics-nmi
name: "NanoMagnetics NMI"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["nmi"]
mime_types: []
platforms: []
developers: ["NanoMagnetics"]
first_released: "<=2013"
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

# NanoMagnetics NMI

Pictures from scanning probe microscopes by NanoMagnetics, some of which map the magnetic field of a surface. One file can hold several pictures.

## How to recognise it

The first four bytes are `NMI3` or `NMI5`. The extension is `.nmi`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [nanomagnetics.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/nanomagnetics.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

- [NMI App Center](https://www.nanomagnetics-inst.com/downloads) (NanoMagnetics, Windows): the maker's page, which links the program that fetches the others

Which of the programs writes this format isn't known. It was not opened for this page.

## Related formats

None known.

## Technical specification

From Gwyddion's source. No second reader was found. Numbers are little-endian; decimal numbers are 32-bit floating point. A text starts with its length, 7 bits in each byte with the lowest bits first; the top bit says that one more byte follows.

1. Signature, 4 bytes
2. Texts with the name and notes
3. Settings: 376 bytes in version 3, 392 in version 5. They hold the number of pictures, the kind of microscope, the date, the voltages and the factors of the scanner
4. The pictures, one after another
5. A few more numbers, if the microscope maps magnetic fields

**A picture**:

| Size | Contents |
|---|---|
| varies | name, a text as above |
| 4, 4 | width and height |
| 4, 4 | width and height of the area in ångström, floating point |
| 4, 4 | voltage range in x and y, floating point |
| 4 | channel |
| 2 | gain |
| 4 × width × height | pixels, signed 32-bit numbers |
| 4 | number of readings that were added up for a pixel. In version 5, Gwyddion takes 1 whatever is stored here |

**Scale**: take off 32768 times the number of readings, then multiply by the size of a voltage step and divide by the gain and the number of readings. That gives a voltage. For heights, factors of the amplifier and the scanner from the settings follow. The rules for the other channels depend on the kind of microscope.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS)
- [nanomagnetics.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/nanomagnetics.c)
