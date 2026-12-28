---
id: cubit-facet
name: "Cubit facet file (FAC)"
also_known_as: []
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["fac"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["Sandia National Laboratories"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "second reader"]
---

# Cubit facet file (FAC)

A plain text file with a surface made of triangles or four-sided facets. Cubit, a mesh program of Sandia National Laboratories, reads it to build geometry.

## How to recognise it

No mark. The first line has two whole numbers.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Cubit](https://www.sandia.gov/files/cubit/15.8/help_manual/WebHelp/geometry/import/importing_facet.htm) (closed) | reads the file with `import facets` |

## Documentation

- [Cubit 15.8: Importing Facet Files](https://www.sandia.gov/files/cubit/15.8/help_manual/WebHelp/geometry/import/importing_facet.htm): the full layout

## Samples

None recorded yet.

## Original software

- [Coreform Cubit](https://coreform.com/products/downloads/), the version sold today, for Windows and Linux. It needs a licence; there are free ones for a trial and for students. It was not opened for this page.

## Related formats

None known.

## Technical specification

| Line | Content |
|---|---|
| first | n, m: how many vertices and how many facets |
| next n lines | number of the vertex, then x, y, z |
| next m lines | number of the facet, then the numbers of its 3 or 4 vertices |

A facet names its vertices by the numbers given in the vertex lines.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Cubit 15.8: Importing Facet Files](https://www.sandia.gov/files/cubit/15.8/help_manual/WebHelp/geometry/import/importing_facet.htm)
- [Coreform Cubit](https://coreform.com/products/coreform-cubit/)
