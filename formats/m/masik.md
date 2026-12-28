---
id: masik
name: "Masik"
also_known_as: []
kinds: ["vector", "scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: []
first_released: ""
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

# Masik

A Swedish format for map data. It is a folder of text files, each of which holds only one kind of shape. How the lines in these files look is not known here.

## How to recognise it

- No mark is known. FME looks for a folder of text files

## Versions and variants

None known.

## What opens it

| Program | What it does |
|---|---|
| [FME](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/masik/masik.htm) | commercial converter, reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/masik/masik.htm) and [on its shapes](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/masik/Feature_Representation.htm), the only descriptions found

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org and the repositories on GitHub were searched for the name on 28 December 2026.

## Related formats

- [KF85](../s/swedish-kf85.md), another Swedish format for map data

## Technical specification

Known from FME's description:

- A file holds symbols, texts, lines or areas, never a mixture
- A symbol has a place and, if wanted, its type
- A text has a place and the words
- A line or area has its points and, if wanted, one property with the name `namn` (Swedish for "name")

The layout of the text is not known.

## Open questions and notes

- Who made the format and when is not known.

## Sources

- Date: no source
- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/masik/masik.htm)
- [on its shapes](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/masik/Feature_Representation.htm)
