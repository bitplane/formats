---
id: genamap-map
name: "GenaMap map"
also_known_as: ["Genasys GenaMap"]
kinds: ["vector"]
extensions: ["fh", "ff", "fl", "fe", "fn", "fc", "ft", "tg", "ts"]
mime_types: []
platforms: ["Unix"]
developers: ["Genasys"]
first_released: "<=1999"
date_basis: "sourced limit: a report of 1999 on the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "specification"]
---

# GenaMap map

Maps of GenaMap, a geographic information system by Genasys. One map is a set of files with the same name and different endings.

## How to recognise it

Look for a file ending in `.FH`. It is the header and gives the type number of the map.

## Versions and variants

- Type 3: a table of attributes.
- Type 4: flat maps with points, lines and areas.
- Type 5: the same with heights.
- Type 7: pictures made of pixels. The place of an imported picture on the map stands in the `.IF` and `.FH` files.
- Type 10: maps with text labels.

## What opens it

| Program | What it does |
|---|---|
| FME | reads types 4, 5 and 10, and the tables of type 3 that belong to them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FME: Genasys GenaMap reader](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/genamap/genamap.htm)
- [GIS prototyping with Genasys products](https://archive.org/details/micro_IA40243302_0515), a Canadian report of 1999: how pictures and maps are brought into GenaMap

## Samples

None recorded yet.

## Original software

GenaMap by Genasys, for Unix with X11. No copy was found.

## Related formats

None known.

## Technical specification

The layout of the bytes wasn't found. The files of a type 4 or 5 map:

| Ending | Contents |
|---|---|
| `.FH` | header |
| `.FF` | features: how to build points, lines and areas |
| `.FL` | chains: the edges that make up a feature |
| `.FE` | edges |
| `.FN` | nodes |
| `.FC` | coordinates of the edges |
| `.FT` | tags |
| `.FQ` | a queue of tags from deleted features |
| `.FR` | the bounding box of each edge |

A type 10 map has `.FH`, `.FF`, `.FT`, `.TG` (rotation, alignment and so on) and `.TS` (the text). A type 3 table has `.FA` (the columns) and `.FD` (the values).

## Open questions and notes

None recorded yet.

## Sources

- Date: [GIS prototyping with Genasys products](https://archive.org/details/micro_IA40243302_0515) (1999)
- [FME: Genasys GenaMap reader](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/genamap/genamap.htm)
