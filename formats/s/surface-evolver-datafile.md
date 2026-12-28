---
id: surface-evolver-datafile
name: "Surface Evolver datafile"
also_known_as: ["Evolver dump file"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["fe", "dmp"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Ken Brakke"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Surface Evolver datafile

Surface Evolver shows what shape a soap film, a drop or another surface takes. Its text file holds a starting shape and also the forces and limits that act on it. The program saves its results in the same form.

## How to recognise it

The file has no mark. Look for the words `VERTICES`, `EDGES`, `FACES` and `BODIES`, each at the start of a line.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Surface Evolver | the program itself |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Ken Brakke: the datafile](http://facstaff.susqu.edu/brakke/evolver/html/datafile.htm)
- [Ken Brakke: rules for writing](http://facstaff.susqu.edu/brakke/evolver/html/syntax.htm)

## Samples

- Example files of the program, in a copy of its source: [`cube.fe`](https://github.com/kashif/evolver/blob/311714617a630afabf72411bff184f3c42b4aa58/fe/cube.fe) (1,226 bytes), [`cat.fe`](https://github.com/kashif/evolver/blob/311714617a630afabf72411bff184f3c42b4aa58/fe/cat.fe) (2,361) and [`phelanc.fe`](https://github.com/kashif/evolver/blob/311714617a630afabf72411bff184f3c42b4aa58/fe/phelanc.fe) (7,878), with more in the same folder

## Original software

- [Surface Evolver](https://kenbrakke.com/evolver/evolver.html) 2.70, 25 August 2013, free, on the maker's page: for [Windows](https://kenbrakke.com/evolver/downloads/Evolver2.70-Win32.zip), for [macOS](https://kenbrakke.com/evolver/downloads/Evolver270-OSX.tar.gz) and as [source](https://kenbrakke.com/evolver/downloads/evolver-2.70.tar.gz) for Unix and Linux. The packages have example files in the folder `fe`

## Related formats

None known.

## Technical specification

Upper and lower case are the same. Comments stand between `/*` and `*/` or after `//`. Values can be formulas. `#include` brings in another file, and `#define` gives a name to a piece of text.

There are six parts, in this order:

| Part | Contents |
|---|---|
| definitions | the kind of model, parameters, limits, extra forces |
| `VERTICES` | number, x, y, z |
| `EDGES` | number, first point, last point |
| `FACES` | number, and the edges around the face |
| `BODIES` | number, and the faces around the body |
| `READ` | commands to be carried out at once |

The numbers begin at 1 and may have gaps. Each line can end with extra words, for example `FIXED` for a point that must not move, `COLOR` for a face or `VOLUME` for a body.

The edges of a face go around it counterclockwise. A minus sign means that the edge is used from its last point to its first. A face can have any number of edges. The program divides it into triangles.

The faces of a body need no order. A minus sign means that the front of the face looks into the body.

In the so-called simplex model, edges and faces are lists of points.

## Open questions and notes

- A dump file has the same form. The program numbers the parts anew when it reads a file.
- The page of the author is the only description that was opened.

## Sources

- [Ken Brakke: the datafile](http://facstaff.susqu.edu/brakke/evolver/html/datafile.htm)
- [Ken Brakke: rules for writing](http://facstaff.susqu.edu/brakke/evolver/html/syntax.htm)
- [Surface Evolver](https://kenbrakke.com/evolver/evolver.html), the maker's page
