---
id: navionics-nv2
name: "Navionics chart (NV2)"
also_known_as: []
kinds: ["scientific or geospatial", "vector"]
extensions: ["nv2"]
mime_types: []
platforms: ["GPS devices"]
developers: ["Navionics"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "samples", "software that opens it", "reverse engineering"]
---

# Navionics chart (NV2)

A sea chart for chart plotters that use maps by Navionics. What is known here comes from small test files that one open project makes itself.

## How to recognise it

No mark is known.

## Versions and variants

- plain, and protected; a 16-bit word in the header says which

## What opens it

| Program | What it does |
|---|---|
| [no-chart-converter](https://github.com/xkyball/number-five/tree/ddecef94e8c7e4d1bf24dbadfa3d0de5278c9088/releases/chart-converter-core) in the project number-five (Python, open, GPL 3) | writes its own plain files and reads those back; it is not a reader for charts that were sold |

## Documentation

- [notes on the writer](https://github.com/xkyball/number-five/blob/ddecef94e8c7e4d1bf24dbadfa3d0de5278c9088/releases/chart-converter-core/docs/NAVIONICS_WRITER.md): the kinds of records
- [notes on attributes](https://github.com/xkyball/number-five/blob/ddecef94e8c7e4d1bf24dbadfa3d0de5278c9088/releases/chart-converter-core/docs/NAVIONICS_TYPED_ATTRIBUTES.md): speaks of a made-up `.nv2` file as its test

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The file is a row of records, each with a type, a length of one, two or four bytes, little-endian, and its content.

| Type | Meaning |
|---|---|
| 16 | information about the file |
| 4 | directory with the places of the maps |
| 17 | header of a map |
| 18 | layer |
| 24, 32, 40 | area, line and point |
| 0 | end |

## Open questions and notes

- The project says that some of its files were accepted by the original reading code. How they look when drawn is not proven.

## Sources

- Date: no source
- [notes on the writer](https://github.com/xkyball/number-five/blob/ddecef94e8c7e4d1bf24dbadfa3d0de5278c9088/releases/chart-converter-core/docs/NAVIONICS_WRITER.md)
- [notes on attributes](https://github.com/xkyball/number-five/blob/ddecef94e8c7e4d1bf24dbadfa3d0de5278c9088/releases/chart-converter-core/docs/NAVIONICS_TYPED_ATTRIBUTES.md)
