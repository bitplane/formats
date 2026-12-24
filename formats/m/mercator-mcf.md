---
id: mercator-mcf
name: "Mercator MCF"
also_known_as: ["STAR-APIC Mercator MCF", "1Spatial Mercator MCF"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["dto", "mcf"]
mime_types: []
platforms: []
developers: ["STAR-APIC", "1Spatial"]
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

# Mercator MCF

Map drawings of Mercator, a program for making maps for print. A map is a set of files with the same first name, one each for lines, areas, points, texts and so on. The layout of the files is not known here.

## How to recognise it

- No mark is known. The names have the form `name_l.dto`, with one of the letters below

## Versions and variants

| Name ends in | Contents |
|---|---|
| `_a.dto` | areas |
| `_e.dto` | places where another file is put in |
| `_j.dto` | jobs |
| `_l.dto` | lines |
| `_p.dto` | points |
| `_t.dto` | texts |

## What opens it

| Program | What it does |
|---|---|
| [FME](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/mcf/mcf.htm) | commercial converter, reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/mcf/mcf.htm) and [on its shapes](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/mcf/Feature_Representation.htm)

## Samples

None recorded yet.

## Original software

Mercator.

## Related formats

None known.

## Technical specification

Known from FME's description:

- The origin is the upper left corner; y grows downwards
- Each shape belongs to a key in a dictionary, and to a numbered group within that key
- The job has a width and a height in the program's own units
- Signs and texts have two scales and turn clockwise
- A place can name another file whose drawing is put there, with scale and turn
- Texts can be slanted, have their spacing changed and follow a curve

The layout of the files is not known.

## Open questions and notes

None.

## Sources

- Date: no source
- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/mcf/mcf.htm)
- [on its shapes](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/mcf/Feature_Representation.htm)
