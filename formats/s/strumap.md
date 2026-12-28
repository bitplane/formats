---
id: strumap
name: "StruMap"
also_known_as: ["Northgate StruMap", "SGF", "SGX"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["sgf", "sgx"]
mime_types: []
platforms: ["Windows"]
developers: ["Northgate"]
first_released: "<=1993"
date_basis: "sourced limit: an advertisement for the program in a yearbook"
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

# StruMap

Text files for map data from the program StruMap. The layout of the lines is not known here.

## How to recognise it

- The file is text. No mark is known

## Versions and variants

| Ending | |
|---|---|
| `.sgf`, `.sgx` | both are text; how they differ is not known |

## What opens it

| Program | What it does |
|---|---|
| [FME](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/strumap/strumap.htm) | commercial converter, reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/strumap/strumap.htm) and [on its shapes](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/strumap/Feature_Representation.htm)

## Samples

None recorded yet.

## Original software

StruMap. An advertisement in the yearbook for 1992/3 says that it runs on PCs with Windows 3 and takes all map formats of the Ordnance Survey.

## Related formats

None known.

## Technical specification

Known from FME's description:

- A feature is a point, a line or an area, and can have further parts: texts with any shape, signs only along lines
- A point has an angle for its sign
- A line has a style number, a colour in red, green and blue, and perhaps a direction of flow: 1 forward, 2 backward, 3 both ways, 4 blocked
- A line can have gaps, each given by place and length
- A sign along a line has a number, angle and scale

The layout of the lines is not known.

## Open questions and notes

None.

## Sources

- Date: [Geographic Information 1992/3](https://archive.org/details/geographicinform0000unse_j4t3), as a limit. Only a search result of the book was seen
- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/strumap/strumap.htm)
- [on its shapes](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/strumap/Feature_Representation.htm)
