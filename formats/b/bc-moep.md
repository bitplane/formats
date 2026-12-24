---
id: bc-moep
name: "MOEP map file"
also_known_as: ["BC MOEP"]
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
needs: ["date", "samples", "documentation", "original software", "developer", "second reader"]
---

# MOEP map file

A binary format for topographic maps from British Columbia in Canada. A set of files makes up one map sheet. The arrangement of the bytes is not known here.

## How to recognise it

- No mark is known

## Versions and variants

Files store coordinates as whole numbers of 16 or of 32 bits. There is also a MOEP form in ASCII text, which FME doesn't read.

## What opens it

| Program | What it does |
|---|---|
| [FME](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/moep/moep.htm) | commercial converter, reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/moep/moep.htm) and [on its shapes](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/moep/Feature_Representation.htm)
- [Specification for data on fish habitats](https://www.env.gov.bc.ca/cariboo/env_stewardship/wrp/reports/fhap/woodjam/fhapsp2.html), British Columbia, which names "the original MOEP binary format" for the province's base maps

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Spatial Archive and Interchange Format](../s/saif.md), a later format from British Columbia

## Technical specification

A small head gives the kind of file, a name for its contents, the map sheet and the size of the coordinates. The features follow. Known from FME's description:

- Each feature has a code of up to 10 characters for what it shows
- A feature of type 05 holds up to 66 characters of text that belong to another feature
- Lines have type 02, 03, 12 or 13. The type tells primary lines from construction lines and straight ones from curves; which is which is not said. Contour lines have the same types and a height
- A point has a place in three dimensions, an angle and two scales
- An arc has start, end and middle, and a direction
- A text has a place, an angle, a size in metres on the ground and up to 66 characters. Its type 05 text can hold `FFFWWWGGGGGG`: font, weight and number of a group of texts

The arrangement of the bytes is not known.

## Open questions and notes

None.

## Sources

- Date: no source
- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/moep/moep.htm)
- [on its shapes](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/moep/Feature_Representation.htm)
- [Specification for data on fish habitats](https://www.env.gov.bc.ca/cariboo/env_stewardship/wrp/reports/fhap/woodjam/fhapsp2.html)
