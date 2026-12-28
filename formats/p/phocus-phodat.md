---
id: phocus-phodat
name: "PHOCUS PHODAT"
also_known_as: []
kinds: ["vector", "scientific or geospatial"]
extensions: ["pdt"]
mime_types: []
platforms: []
developers: ["Zeiss"]
first_released: "<=1992"
date_basis: "sourced limit: Phocus was in use then; the file itself is not named"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "documentation", "second reader"]
---

# PHOCUS PHODAT

Map data of PHOCUS, a program by Zeiss. A text file holds points, lines, areas and texts, each with two codes for what it shows. The layout of the file is not known here.

## How to recognise it

- The file is ASCII text. No mark is known

## Versions and variants

Coordinates have two or three dimensions.

## What opens it

| Program | What it does |
|---|---|
| [FME](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/phocus/phocus.htm) | commercial converter, reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/phocus/phocus.htm) and [on its shapes](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/phocus/Feature_Representation.htm)

## Samples

None recorded yet.

## Original software

PHOCUS. In 1992 the US Geological Survey used it with a Zeiss P3, an instrument for drawing maps from pairs of air photos, and took its data to AutoCAD.

## Related formats

None known.

## Technical specification

Each shape has an object code and an item code, which together say what it is. There is no room for other properties. The layout of the file is not known.

## Open questions and notes

None.

## Sources

- Date: [Mapping sciences summary, 1992](https://archive.org/details/mappingsciencess00unit), as a limit
- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/phocus/phocus.htm)
- [on its shapes](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/phocus/Feature_Representation.htm)
