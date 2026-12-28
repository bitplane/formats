---
id: framme-sef
name: "FRAMME Standard Exchange Format"
also_known_as: ["SEF", "Intergraph SEF"]
kinds: ["vector", "scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: ["Intergraph"]
first_released: "<=1995"
date_basis: "sourced limit: the FRAMME Loader Reference Guide is from 1995"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "documentation", "samples", "software that opens it"]
---

# FRAMME Standard Exchange Format

SEF is the text format for loading maps into Intergraph's program FRAMME. One object can have several drawn parts, for example a line, a symbol and a text.

## How to recognise it

- Text. No signature or ending is recorded.

## Versions and variants

- None are named.

## What opens it

No program was found that reads it. [FME](https://safe.com/) writes it (commercial).

## Documentation

- FRAMME Loader Reference Guide (Huntsville, 1995), Intergraph's own description, as [FME's older page](https://docs.safe.com/fme/2016.0/html/FME_Desktop_Documentation/FME_ReadersWriters/sef/sef.htm) says. It was not found.
- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/sef/sef.htm) and its [list of the drawn parts](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/sef/SEF_Components.htm).
- [Expert Systems, 2002](https://archive.org/details/expertsystemstec0004unse): a chapter by David Russomanno prints a piece of such a file as its figure 23. The book can only be borrowed

## Samples

None recorded yet.

## Original software

- Intergraph FRAMME.

## Related formats

- [DGN (MicroStation / Intergraph)](../d/dgn-microstation-intergraph.md), Intergraph's drawing format. [Intergraph SIF](../i/intergraph-sif.md), another exchange format of the company.

## Technical specification

The layout of the text is not known. A file has three kinds of entry:

- the description of the workset, the piece of the map that FRAMME is to create
- reference features, which others can point to several times
- regular features, each with one or more components and with the user's own attributes

| Component | Drawn as |
|---|---|
| Arc, curve, line | line work |
| Shape | closed area |
| Cell, symbol | stored symbol |
| Text, and text nodes (fixed, display, complement, repeat) | text |
| Nongraphic | nothing |

A component has a label of up to 31 characters and these properties:

| Property | Range |
|---|---|
| Level | 1 to 63 |
| Line style | 0 to 7 |
| Colour | 0 to 255 |
| Line weight | 0 to 31 |

Marks for "out of scope" at the beginning and end tell that a component goes on beyond the area that the index shapes of the file define.

## Open questions and notes

- Known here only through a program that writes the format.

## Sources

- Date: [Expert Systems, 2002](https://archive.org/details/expertsystemstec0004unse), as a limit. It gives the guide the year 1995. Only a search result of the book was seen
- [FME's older page](https://docs.safe.com/fme/2016.0/html/FME_Desktop_Documentation/FME_ReadersWriters/sef/sef.htm)
- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/sef/sef.htm)
- [list of the drawn parts](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/sef/SEF_Components.htm)
