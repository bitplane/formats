---
id: cyberspace-description-format
name: "Cyberspace Description Format"
also_known_as: ["CDF"]
kinds: ["3D model or scene"]
extensions: []
mime_types: []
platforms: []
developers: ["Autodesk"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["samples", "date"]
---

# Cyberspace Description Format

A text language for 3D scenes that Autodesk proposed as the base of VRML. It grew out of the format of the same name in Autodesk's Cyberspace Developer Kit 1.0 and 1.01, but isn't the same.

## How to recognise it

Plain text, with sections written as dictionaries in square brackets. A file may begin with a line that starts with `; -*-` and holds settings such as the base for whole numbers. That line isn't required, so there is no fixed signature. The description names no ending.

## Versions and variants

| Version | Note |
|---|---|
| Cyberspace Developer Kit 1.0 and 1.01 | the older format of the same name |
| the proposal for VRML | the one described here |

[VRML](../v/vrml.md) 1.0 was in the end based on [Open Inventor scene](../o/open-inventor.md), not on this one.

## What opens it

No program that reads it was found.

## Documentation

- [CDF: Cyberspace Description Format](https://paulbourke.net/dataformats/cdf/), the proposal, kept by Paul Bourke
- [Cyberspace Developer Kit 1.0.1](https://archive.org/details/cyberspace_developer_kit): the item also holds a PDF with the name of the format. It was not compared with the proposal

## Samples

None recorded yet.

## Original software

- [Cyberspace Developer Kit 1.0.1](https://archive.org/details/cyberspace_developer_kit), Autodesk, February 1993, for the older format of the same name. It was not opened for this page.

## Related formats

- [VRML](../v/vrml.md): the language the proposal was made for
- [DXF (Drawing Interchange Format)](../d/dxf-drawing-interchange-format.md), [3D Studio scene (3DS, PRJ, MLI)](../0-9/3d-studio-3ds.md), [Open Inventor scene](../o/open-inventor.md), [Geomview OOGL file](../g/geomview-oogl.md): formats that a CDF file can hand over to other readers

## Technical specification

Everything is built from a few kinds of values, with white space between them:

| Value | Written as |
|---|---|
| whole number | 32 bits |
| real number | double precision |
| text | in double quotes |
| tuple | `( )` |
| queue | `{ }` |
| dictionary | `[ ]` |
| further types | a name between percent signs, such as `vector3`, `matrix`, `rotation` or `data_block` |
| comment | from `;` to the end of the line |

Nine characters are reserved: `% ; ( ) { } [ ] "`. The sections of a file are dictionaries for geometry, displays, viewers, lights and materials. Makers can add names of their own that begin with letters and an underscore; Autodesk keeps `AD_` and `CY_`. The coordinates are right-handed.

## Open questions and notes

The page with the proposal carries no date that could be used here.

## Sources

- Date: no source
- [CDF: Cyberspace Description Format](https://paulbourke.net/dataformats/cdf/)
