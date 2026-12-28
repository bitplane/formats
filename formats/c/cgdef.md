---
id: cgdef
name: "ComGraphix Data Exchange Format"
also_known_as: ["CGDEF"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["cgdef"]
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["ComGraphix"]
first_released: "<=1991"
date_basis: "sourced limit: a magazine of August 1991 names the program"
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

# ComGraphix Data Exchange Format

The exchange format of MapGraphix, a mapping program. It is text made of keywords and values and holds a whole map in one file. The keywords are not known here.

## How to recognise it

- The file is text. No mark is known

## Versions and variants

None known.

## What opens it

| Program | What it does |
|---|---|
| [FME](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/cgdef/cgdef.htm) | commercial converter, reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/cgdef/cgdef.htm) and [on its shapes](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/cgdef/Feature_Representation.htm)

## Samples

None recorded yet.

## Original software

MapGraphix for the Macintosh, by ComGraphix of Clearwater, Florida. In 1991 the part that took maps in and gave them out was called MapLink. No copy was found.

## Related formats

None known.

## Technical specification

The file has the settings of the map, then its layers (called overlays), then the shapes. Known from FME's description:

- Shapes are symbols, lines, areas, texts, ellipses and arcs
- Each can have a name of up to 31 characters
- Colours are numbers in a table whose red, green and blue run from 0 to 65,535
- A symbol is a small drawing made of other shapes. It is defined once and placed by its number, with a scale from 1 to 20
- Shapes can be put together in groups
- A layer can also hold a TIFF picture. FME doesn't read those

The keywords themselves are not known.

## Open questions and notes

None.

## Sources

- Date: [MacWEEK, 20 August 1991](https://archive.org/details/mac-week-v-5-n-29). It is a limit for the program; the format is not named there
- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/cgdef/cgdef.htm)
- [on its shapes](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/cgdef/Feature_Representation.htm)
