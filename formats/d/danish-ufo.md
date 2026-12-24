---
id: danish-ufo
name: "Danish UFO map data"
also_known_as: ["UFO", "KMS UFO"]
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
needs: ["date", "documentation", "samples", "second reader"]
---

# Danish UFO map data

UFO is a text format in which the National Survey and Cadastre of Denmark (KMS) exchanges map objects. Every point can say where it came from and how exact it is.

## How to recognise it

- Plain text. No signature or ending is recorded.

## Versions and variants

- None are named.

## What opens it

| Program | What it does |
|---|---|
| [FME](https://safe.com/) | reads and writes it (commercial) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/ufo/ufo.htm), which says that the format is published.
- [FME's list of the fields](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/ufo/Feature_Representation.htm).

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [DSFL](../d/dsfl.md), the other Danish map format; the codes for the position of a label come from it.

## Technical specification

Coordinates are whole numbers, in centimetres. Besides the objects the file holds tables that the objects point into, in its sections 2 to 5. FME lists these parts in a fixed order:

1. header with the name of the coordinate system (up to 25 characters)
2. origin and precision of points
3. types of label
4. types of reference to other objects
5. origin of objects

Each entry of these tables is a group number with one or more lines of text.

An object consists of:

| Part | Fields |
|---|---|
| Object line | object code, name of the database (up to 80 characters), key in that database (0 = none given yet), group number of the object's origin |
| References | group number, name of a database, key |
| Labels | see below |
| Geometry | points, lines, polygons or groups of polygons; the first ring of a polygon is the outer one, the others are holes. Each point has the number of its origin group |

A label has a type (`L` full description, `F` free text), its group, northing, easting, height, origin of the point, font, letters (0 mixed, 1 capitals only), size, colour, justification, angle, spacing, a number and the text (up to 80 characters). The number tells 0, an ordinary word, from 1, a place name. Justification runs from 1 to 9: top left, top middle, top right, middle left, middle, middle right, bottom left, bottom middle, bottom right.

## Open questions and notes

- How these fields are laid out on the lines, and whether the tables come before or after the objects, is not known: the official description was not found, and FME's pages name only the contents.

## Sources

- Date: no source
- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/ufo/ufo.htm)
- [FME's list of the fields](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/ufo/Feature_Representation.htm)
