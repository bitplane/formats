---
id: skunks-geo
name: "Skunks car model (GEO, COL)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["geo", "col", "cld", "ref"]
mime_types: []
platforms: ["Linux", "Windows"]
developers: ["Matei Petrescu"]
first_released: "<=2011"
date_basis: "sourced limit: [source code](https://github.com/danfragoso/skunks/blob/9d540b161c85bbe80f08b2d412f33c5893abeea3/src/readfile.h), copyright 2007 to 2011"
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

# Skunks car model (GEO, COL)

Shapes for Skunks, a free simulation of driving a car. All the files are plain text.

## How to recognise it

No mark. A `.geo` file begins with two whole numbers, the vertices and the triangles. The sample `cdt1.geo` begins with `55 66`.

## Versions and variants

- `.geo`: vertices and triangles
- `.col`: colours for ranges of triangles
- `.cld`: which triangles can be left out when they face away
- `.ref`: simple shapes for the physics

## What opens it

| Program | What it does |
|---|---|
| [Skunks](https://matei.one/) (free, open source) | its own program |
| [3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) (closed) | reads `.geo` and `.col`, [since version 1.30 for Amiga](http://3dconverter.synology.me/3doc/history-h.html), 12 April 2025 |

## Documentation

- [readfile.h](https://github.com/danfragoso/skunks/blob/9d540b161c85bbe80f08b2d412f33c5893abeea3/src/readfile.h): the code that reads the files
- [README.md](https://github.com/danfragoso/skunks/blob/9d540b161c85bbe80f08b2d412f33c5893abeea3/README.md): the program

## Samples

- [cdt1.geo](https://github.com/danfragoso/skunks/blob/9d540b161c85bbe80f08b2d412f33c5893abeea3/data/cdt1.geo), [cdt1.col](https://github.com/danfragoso/skunks/blob/9d540b161c85bbe80f08b2d412f33c5893abeea3/data/cdt1.col), [cdt1.cld](https://github.com/danfragoso/skunks/blob/9d540b161c85bbe80f08b2d412f33c5893abeea3/data/cdt1.cld) and [cdt1.ref](https://github.com/danfragoso/skunks/blob/9d540b161c85bbe80f08b2d412f33c5893abeea3/data/cdt1.ref)

## Original software

- [Skunks](https://matei.one/), site of the author, with version 5.1.1
- [Skunks at SourceForge](https://sourceforge.net/projects/skunks/files/)
- [Source code of version 4.2.0](https://github.com/danfragoso/skunks/tree/9d540b161c85bbe80f08b2d412f33c5893abeea3), under the GPL 3

## Related formats

None known.

## Technical specification

All numbers are separated by blanks. X points up, Y to the right, Z is the depth.

- `.geo`: number of vertices, number of triangles; then x, y and z for each vertex; then for each triangle the letter `f` and three vertex numbers, counted from 1
- `.col`: number of entries; then for each the first and the last triangle, and red, green and blue. The word `fullbright` can follow, with a number and as many pairs of first and last triangle.
- `.cld`: number of entries; then for each the first and the last triangle, a letter and a point x, y, z. With `v` the triangles can be seen from that point, with `i` they can't.
- `.ref`: number of shapes; then for each a word (`box`, `cyl`, `sph` or `trim`) and its sizes

## Open questions and notes

- The layout was read from the code of version 4.2.0. Later versions were not compared.

## Sources

- [readfile.h](https://github.com/danfragoso/skunks/blob/9d540b161c85bbe80f08b2d412f33c5893abeea3/src/readfile.h)
- [README.md](https://github.com/danfragoso/skunks/blob/9d540b161c85bbe80f08b2d412f33c5893abeea3/README.md)
