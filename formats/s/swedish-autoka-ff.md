---
id: swedish-autoka-ff
name: "AutoKa transfer file"
also_known_as: ["Metria AutoKa FF"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["ff"]
mime_types: []
platforms: []
developers: ["Metria"]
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
needs: ["date", "samples", "documentation", "second reader"]
---

# AutoKa transfer file

A binary format for map data from AutoKa, a Swedish mapping system. It carries points, lines, areas and texts between a central database and workstations. The arrangement of the bytes is not known here.

## How to recognise it

- No mark is known. A small text file `autoka.par` may lie next to it

## Versions and variants

None known.

## What opens it

| Program | What it does |
|---|---|
| [FME](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/ff/ff.htm) | commercial converter, reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/ff/ff.htm) and [on its shapes](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/ff/Feature_Representation.htm)

## Samples

None recorded yet.

## Original software

AutoKa and AutoKa-PC.

## Related formats

- [KF85](../s/swedish-kf85.md) and [Masik](../m/masik.md), text formats from Sweden

## Technical specification

The file is a row of binary records of different length, one for each detail. Points, lines and texts are simple details. Areas, groups and clusters are made of others.

Known from FME's description:

- The x axis runs up and the y axis to the right
- Each detail has a unique number, a type of up to 10 characters, dates such as `1997-11-25, 21:14` and signatures of up to 8 characters
- It may have an outer name of up to 64 characters: a free name, a name made of area, type and running number, or the Swedish name of a piece of land
- A mark says whether the detail has to be put back into the database, and another whether it is normal, deleted or changed
- The head holds the date of the original data, the signature of the maker and factors for the scale. Not all programs kept these, so they are also written to `autoka.par`

The arrangement of the bytes is not known.

## Open questions and notes

- The makers' documents call a closed shape "area" and an open one "polygon".

## Sources

- Date: no source
- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/ff/ff.htm)
- [on its shapes](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/ff/Feature_Representation.htm)
