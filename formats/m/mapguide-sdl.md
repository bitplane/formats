---
id: mapguide-sdl
name: "Autodesk MapGuide SDL"
also_known_as: ["SDL"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["sdl"]
mime_types: []
platforms: ["Windows"]
developers: ["Autodesk"]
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
needs: ["date", "samples", "documentation", "specification", "original software"]
---

# Autodesk MapGuide SDL

A text format for the map objects of Autodesk MapGuide. A file holds points, lines or areas, each with a name, a number and a web address.

## How to recognise it

Text files ending in `.sdl`. Not enough is known about the content to tell them apart from other text files.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| FME | reads and writes the format (closed) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FME, MapGuide SDL reader and writer](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/sdl/sdl.htm): what a file can hold.
- [FME, how SDL objects are represented](https://docs.safe.com/fme/2017.0/html/FME_Desktop_Documentation/FME_ReadersWriters/sdl/Feature_Representation.htm): the three kinds of object and the values that go with them.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Spatial Data File (Autodesk MapGuide SDF)](../m/mapguide-sdf.md), the later map file of MapGuide.

## Technical specification

The line-by-line syntax isn't described in any source found. What FME's manual says:

- The format is ASCII text.
- One data set is a folder with one or more `.sdl` files.
- An object is a point, a line or a polygon. Objects without a shape are possible as well.
- Positions have two or three coordinates.
- Each object has a list of points, a name, an ID and a web address. The address may be empty.
- A file for MapGuide has only one kind of object.

## Open questions and notes

- Two searches found no description from Autodesk, and a search of public code found no reader.

## Sources

- Date: no source
- [FME, MapGuide SDL reader and writer](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/sdl/sdl.htm)
- [FME, how SDL objects are represented](https://docs.safe.com/fme/2017.0/html/FME_Desktop_Documentation/FME_ReadersWriters/sdl/Feature_Representation.htm)
