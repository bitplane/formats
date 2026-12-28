---
id: spml
name: "SPML (Scanning Probe Microscopy Markup Language)"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["xml", "spml"]
mime_types: []
platforms: []
developers: []
first_released: "<=2006"
date_basis: "sourced limit: the copyright year in Gwyddion's reader"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "documentation", "developer"]
---

# SPML (Scanning Probe Microscopy Markup Language)

An XML format meant to exchange data between programs for scanning probe microscopes. It can hold pictures, curves and data with more dimensions.

## How to recognise it

An XML file with the root `SPML` and the name space `http://spml.net/SPML`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [spml.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/spml.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched, titles and full text, without a result. Gwyddion's reader names no program that writes the format, and spml.net, the address in its name space, belongs to a conference today.

## Related formats

None known.

## Technical specification

From Gwyddion's source. No second reader was found.

- `Axes` has groups of `Axis` elements. An axis has a name, a unit, a start, a step and a number of points.
- `DataChannels` has groups of `DataChannel` elements. A channel has a name, a unit, a type of number (`dataFormat`), an order of bytes (`byteOrder`) and the name of its reading method.
- `ReadMethod` tells how the values of a channel run along the axes.

The values stand in the element itself. The attribute `coding` says how they are written:

| Value | Meaning |
|---|---|
| `ASCII` | plain numbers |
| `HEX` | hexadecimal text |
| `BASE64` | Base64 |
| `ZLIB-COMPR-BASE64` | packed with zlib, then Base64 |
| `BINARY` | bytes as they are |

## Open questions and notes

None recorded yet.

## Sources

- Date: [spml.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/spml.c)
