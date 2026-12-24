---
id: dmdf
name: "Digital Map Data Format"
also_known_as: ["DMDF"]
kinds: ["vector", "scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: []
first_released: "unknown"
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "developer", "documentation", "samples", "second reader"]
---

# Digital Map Data Format

DMDF is a text format for topographic maps. Its objects are marked with the feature codes of a Canadian standard, the CCSM National Standards for the Exchange of Digital Topographic Data.

## How to recognise it

- Text. No signature or ending is recorded.

## Versions and variants

- None are named.

## What opens it

| Program | What it does |
|---|---|
| [FME](https://safe.com/) | reads it (commercial) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/dmdf/dmdf.htm).
- [FME's list of the fields](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/dmdf/Feature_Representation.htm).

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [CITS Data Transfer Format](../c/cits-qlf.md), [MOEP map file](../b/bc-moep.md) and [Spatial Archive and Interchange Format](../s/saif.md), other Canadian map formats.

## Technical specification

The layout of the text is not known. What the file can hold:

| Type | Contents |
|---|---|
| Point | position in three dimensions, feature code, rotation of the symbol, horizontal and vertical scale |
| Line | points, feature code |
| Curve, annotation | defined, but not used in real files |

The feature code has up to 10 letters and digits. The rotation is counted anticlockwise from a line of the UTM grid that runs from west to east. The two scales are multiples of the symbol's normal size and are applied before the rotation.

## Open questions and notes

- Who made the format, and when, was not found.

## Sources

- Date: no source
- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/dmdf/dmdf.htm)
- [FME's list of the fields](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/dmdf/Feature_Representation.htm)
