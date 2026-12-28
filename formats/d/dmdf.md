---
id: dmdf
name: "Digital Map Data Format"
also_known_as: ["DMDF"]
kinds: ["vector", "scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: ["Government of Alberta"]
first_released: "<=1990"
date_basis: "sourced limit: a conference paper of 1990 describes it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "documentation", "samples", "second reader"]
---

# Digital Map Data Format

DMDF is a text format for topographic maps. It was made for the digital maps of Alberta in Canada at a scale of 1:20,000 and then used elsewhere too, as there was hardly anything else. British Columbia built its own [MOEP map file](../b/bc-moep.md) on it. Its objects are marked with the feature codes of a Canadian standard, the CCSM National Standards for the Exchange of Digital Topographic Data.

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
- [GIS 90, papers of a symposium in Victoria, Canada](https://archive.org/details/micro_IA40243308_2431), 1990: a paper on Canadian exchange formats, page 273 of the book, has a paragraph on DMDF

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [CITS Data Transfer Format](../c/cits-qlf.md), [MOEP map file](../b/bc-moep.md) and [Spatial Archive and Interchange Format](../s/saif.md), other Canadian map formats.

## Technical specification

The layout of the text is not known. It is ASCII with fields of a fixed width: 10 digits for x and y, 8 for the height. The head is very short. What the file can hold:

| Type | Contents |
|---|---|
| Point | position in three dimensions, feature code, rotation of the symbol, horizontal and vertical scale |
| Line | points, feature code |
| Curve, annotation | defined, but not used in real files |

The feature code has up to 10 letters and digits. The rotation is counted anticlockwise from a line of the UTM grid that runs from west to east. The two scales are multiples of the symbol's normal size and are applied before the rotation.

## Open questions and notes

- The year in which it was made was not found.

## Sources

- Date: [GIS 90, papers of a symposium in Victoria, Canada](https://archive.org/details/micro_IA40243308_2431) (1990)
- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/dmdf/dmdf.htm)
- [FME's list of the fields](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/dmdf/Feature_Representation.htm)
