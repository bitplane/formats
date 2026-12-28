---
id: gpc-polygon-file
name: "GPC polygon file (GPF)"
also_known_as: ["Generic Polygon Clipper polygon file"]
kinds: ["vector"]
extensions: ["gpf"]
mime_types: []
platforms: ["Windows", "Unix"]
developers: ["Alan Murta"]
first_released: "<=2004"
date_basis: "sourced limit: [gpc.h](https://github.com/LuaDist/gpc/blob/93cd87c6932386c40ec6aa024b44df43930cc8ba/gpc.h) of version 2.32, dated 17 December 2004, which has the function that reads the file"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# GPC polygon file (GPF)

A flat polygon, with or without holes, as plain text. It belongs to the Generic Polygon Clipper, a C library that cuts and joins polygons.

## How to recognise it

There is no mark. The file is text with nothing but numbers.

## Versions and variants

- without marks for holes
- with a line after each number of points that says whether the outline is a hole

## What opens it

| Program | What it does |
|---|---|
| [Generic Polygon Clipper](https://github.com/LuaDist/gpc/tree/93cd87c6932386c40ec6aa024b44df43930cc8ba) (C, source on GitHub) | reads and writes the file |
| [rgeos](https://rdrr.io/cran/rgeos/man/gpc-polyfile.html) (R, open) | reads and writes the file |

## Documentation

- [gpc-polyfile](https://rdrr.io/cran/rgeos/man/gpc-polyfile.html) in the R package rgeos: the layout with examples
- [gpc.h](https://github.com/LuaDist/gpc/blob/93cd87c6932386c40ec6aa024b44df43930cc8ba/gpc.h): the functions

## Samples

None recorded yet.

## Original software

- [Generic Polygon Clipper](https://github.com/LuaDist/gpc/tree/93cd87c6932386c40ec6aa024b44df43930cc8ba), a copy of the source on GitHub

## Related formats

- [Grace Pattern File (GPF)](../g/grace-pattern-file.md): another `.gpf`
- [Geosoft project (GPF)](../g/geosoft-project.md): another `.gpf`

## Technical specification

1. the number of outlines
2. for each outline: the number of its points; in the second kind 1 for a hole or 0 for none; then one line `x y` for each point

A reader has to be told which of the two kinds it gets.

## Open questions and notes

None recorded yet.

## Sources

- [gpc-polyfile](https://rdrr.io/cran/rgeos/man/gpc-polyfile.html)
- [gpc.h](https://github.com/LuaDist/gpc/blob/93cd87c6932386c40ec6aa024b44df43930cc8ba/gpc.h)
