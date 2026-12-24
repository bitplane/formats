---
id: gtviewer
name: "GTViewer"
also_known_as: ["GTM", "GTX", "GTG"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["gtm", "gtx", "gtg", "gtn", "dfn", "flt"]
mime_types: []
platforms: []
developers: ["Graphic Technologies, Inc."]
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
needs: ["date", "samples", "second reader", "documentation"]
---

# GTViewer

The map format of GTViewer and its sister programs by Graphic Technologies. A map is either a manager file with many files around it or one file with everything in it. The layout of the binary parts isn't known here.

## How to recognise it

- No mark is known

## Versions and variants

| Ending | |
|---|---|
| GTM | the manager file, which names the others |
| GTX | everything in one file, for the whole map or for the inside of a polygon. Made for Pocket GTViewer |

## What opens it

| Program | What it does |
|---|---|
| [FME](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/gti_gtviewer/gti_gtviewer.htm) | commercial converter, reads GTG and part of GTX, writes GTM and GTG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FME's page on the format](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/gti_gtviewer/gti_gtviewer.htm)

## Samples

None recorded yet.

## Original software

GTViewer, Pocket GTViewer, GTVx, GTWeb, GTRead, GTCreate, GT/Field and GTData.

## Related formats

None known.

## Technical specification

The files around a `.GTM` file:

| File | Form | |
|---|---|---|
| `.GTG` | binary | the shapes of one category |
| `.GTN` | binary | search index for the places in one GTG file |
| `.DFN` | binary | one font of letters or symbols |
| `Color.txt` | text | colour numbers with their red, green and blue |
| `Filter#.FLT` | text | what is shown at first, and between which scales |
| `Range.txt` | text | the area covered |
| `Data.txt` | text | tables, values divided by upright bars |
| `Data.tab` | text | description of the tables |
| `Data.idx` | binary | search index for the tables |

A `.GTX` file holds the contents of all of these. How is not known.

## Open questions and notes

None.

## Sources

- Date: no source
- [FME's page on the format](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/gti_gtviewer/gti_gtviewer.htm)
