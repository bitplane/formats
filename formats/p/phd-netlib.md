---
id: phd-netlib
name: "PHD (Netlib polyhedra)"
also_known_as: ["PolyHedral Database"]
kinds: ["3D model or scene"]
extensions: ["phd"]
mime_types: []
platforms: []
developers: ["Netlib"]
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
needs: ["date"]
---

# PHD (Netlib polyhedra)

Netlib, a public library of mathematical software, holds a collection of polyhedra, one text file for each body. A file has the name and symbol of the polyhedron, its corners and faces, and also a net, the flat shape from which a paper model can be folded.

## How to recognise it

Lines with a colon and a word, such as `:name`, `:number`, `:symbol` and `:solid`, start the parts of the file. The last line is `:EOF`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Netlib's sample code | in C, from the collection itself. It reads all fields. |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Paul Bourke: PolyHedral Database](https://paulbourke.net/dataformats/phd/), the description of the collection with a cube as an example
- [Netlib: manual page for the polyhedra](https://www.netlib.org/polyhedra/poly.man)
- [Netlib: C code that reads the files](https://www.netlib.org/polyhedra/poly.src)

## Samples

- The collection is at Netlib, [netlib.org/polyhedra](https://www.netlib.org/polyhedra/). Its index has a number and a name on each line, parted by a tab; the number is the name of the file.

## Original software

None recorded yet.

## Related formats

[VEF (vertices, edges, faces)](../v/vertex-edge-face.md) is a much simpler list of corners, edges and faces.

## Technical specification

A line that starts with `:` is the name of a field. The field lasts until the next such line. The known fields:

| Field | Content |
|---|---|
| `:number` | number of the polyhedron, also the name of its file |
| `:name` | name in small letters, under 128 characters |
| `:symbol` | Johnson symbol and Schläfli symbol, parted by a tab, written for the formula program `eqn` |
| `:dual` | name of the dual polyhedron; a tab and its number may follow |
| `:sfaces`, `:svertices` | appear in the example without explanation: numbers of faces and corners with their kinds |
| `:vertices` | a line with the count, then x, y, z for each point |
| `:net` | faces of the flat net |
| `:solid` | faces of the solid body |
| `:hinges` | the edges at which the net is folded |
| `:dihedral` or `:dih` | angles between neighbouring faces |
| `:EOF` | end |

`:net` and `:solid` start with a line that has the number of faces and the largest number of corners of a face. Each face is a line with its number of corners and then the numbers of the points, counted from 0, counter-clockwise when seen from outside. Both use the same list of points: in the example the first 14 belong to the net and the other 8 to the solid.

`:hinges` starts with the number of hinges. Each one has a face, a side of it, a second face, a side of that, and the angle in radians. Faces and sides count from 0.

`:dihedral` starts with the number of different angles. Each has a count and the angle; if the count is not 0, that many pairs of face and edge follow.

A value may be followed by the exact expression in square brackets, without spaces: `-1.5[-3/2]`. Expressions follow the Unix calculator `bc` and can use these letters as functions and constants: `a` arc tangent, `b` cube root, `c` cosine, `d` tangent, `p` pi, `q` square, `r` arc cosine, `s` sine, `t` the golden ratio.

## Open questions and notes

- The description says that the first line of `:vertices` has the number of points. In the example there are two numbers, `22 14`; the second seems to be the number of points in the net.
- The field for the angles is called `dihedral` in the description and `dih` in the example.

## Sources

- [Paul Bourke: PolyHedral Database](https://paulbourke.net/dataformats/phd/)
- [Netlib: manual page for the polyhedra](https://www.netlib.org/polyhedra/poly.man)
- [Netlib: C code that reads the files](https://www.netlib.org/polyhedra/poly.src)
