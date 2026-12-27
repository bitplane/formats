---
id: swedish-kf85
name: "KF85"
also_known_as: ["Swedish KF85"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["k85"]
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

# KF85

A Swedish text format for maps and survey data. It holds points with their accuracy, lines, arcs and texts, each marked with a nine-digit code for what it shows. The layout of the lines is not known here.

## How to recognise it

- The file is text. The head names the Swedish coordinate system

## Versions and variants

None known.

## What opens it

| Program | What it does |
|---|---|
| [FME](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/kf85/kf85.htm) | commercial converter, reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/kf85/kf85.htm) and [on its shapes](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/kf85/Feature_Representation.htm)
- KF85 Reference Manual: named by [FME](https://docs.safe.com/fme/2018.0/html/FME_Desktop_Documentation/FME_ReadersWriters/kf85/kf85.htm) as the full description, not found

## Samples

None recorded yet.

## Original software

KF85 was also the name of the program that the format was made for. FME's page speaks of the "KF85 product" and of a KF85 Reference Manual. Neither the program nor its maker was found.

## Related formats

- [Masik](../m/masik.md), another Swedish format for map data
- [AutoKa transfer file](../s/swedish-autoka-ff.md), a binary one

## Technical specification

Known from FME's description:

| Item | Contents |
|---|---|
| Point | a place in two or three dimensions; mean error of the place and of the height, in millimetres up to 32,767; perhaps a text and a symbol |
| Line | points with coordinates, or the names of points elsewhere in the file; perhaps a text |
| Arc | two half axes, turn, start angle and sweep |
| Text | up to 62 characters, with height and width in millimetres, turn, distance of lines and a font name of two characters |
| Symbol | a sign with height, width and turn |
| Common information | facts that belong to no shape and may stand anywhere |
| Comment | free text |

Every item has a code of nine digits. Points, lines and texts have an internal name of up to nine characters. The text at a point or line has up to 20 characters. Items can have more properties, whose names are whole numbers.

Angles are stored in gon (400 to a full circle). A number from 1 to 9 says which spot of the box around a text lies at the given place.

The layout of the lines is not known.

## Open questions and notes

- FME says that the font field has no documented standard.

## Sources

- Date: no source
- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/kf85/kf85.htm)
- [on its shapes](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/kf85/Feature_Representation.htm)
