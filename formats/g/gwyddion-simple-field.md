---
id: gwyddion-simple-field
name: "Gwyddion Simple Field (GSF)"
also_known_as: ["GSF"]
kinds: ["scientific or geospatial"]
extensions: [".gsf"]
mime_types: []
platforms: []
developers: ["David Nečas"]
first_released: "<=2010"
date_basis: "sourced limit: Gwyddion's guide says that version 2.20 was the first with this format, and its news list has that version in 2010"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Gwyddion Simple Field (GSF)

A simple format for one height picture, made so that other people's programs can easily write files for Gwyddion. It has a short text header and then the plain values.

## How to recognise it

The first line is `Gwyddion Simple Field 1.0`, ended by a line feed. The extension is `.gsf`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/) | reads and writes, since version 2.20 |
| [AtomicJ](https://github.com/pawelHerm/AtomicJ/blob/d0117b206f25a29e0d1c321cac9bcc875bdd8d07/AtomicJ/src/atomicJ/readers/gwyddionSimple) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Simple Field Files](https://gwyddion.net/documentation/user-guide-en/gsf.html), the description by Gwyddion's makers
- [gsffile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/gsffile.c), the reader and writer in Gwyddion's source, in a copy on GitHub

## Samples

None recorded yet.

## Original software

[Gwyddion](https://gwyddion.net/)

## Related formats

- [Gwyddion native data (GWY)](../g/gwyddion-gwy.md): the full format of the same program

## Technical specification

From the makers' description.

1. The first line, as above
2. Lines of the form `name = value`, each ended by a line feed, in UTF-8
3. One to four zero bytes, so that the data starts at a multiple of 4. There is always at least one
4. The values: 32-bit floating point numbers, little-endian, row by row from the top

| Name | Needed | Contents |
|---|---|---|
| `XRes`, `YRes` | yes | width and height in pixels |
| `XReal`, `YReal` | no | width and height in real units. 1.0 if missing |
| `XOffset`, `YOffset` | no | place of the picture. 0.0 if missing |
| `XYUnits`, `ZUnits` | no | units, without a prefix such as "nano" |
| `Title` | no | name of the picture |

Other names are allowed and are kept as notes. Numbers in the text use a decimal point.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Simple Field Files](https://gwyddion.net/documentation/user-guide-en/gsf.html), [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS)
- [gsffile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/gsffile.c)
