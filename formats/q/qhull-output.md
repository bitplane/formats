---
id: qhull-output
name: "Qhull output files (OFF, Mathematica, Maple, Geomview)"
also_known_as: ["Qhull OFF", "Qhull Mathematica"]
kinds: ["3D model or scene"]
extensions: ["txt", "m"]
mime_types: []
platforms: ["Windows", "Unix"]
developers: ["C. B. Barber", "The Geometry Center"]
first_released: "<=1993"
date_basis: "sourced limit: copyright notice in the source, from 1993"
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

# Qhull output files (OFF, Mathematica, Maple, Geomview)

Qhull is a program that finds the convex hull of a set of points: the smallest body without dents that holds them all. It also works out Delaunay triangulations and Voronoi diagrams. It writes its result as plain text in one of many forms, chosen with a letter on the command line. Several of them are used to pass a body on to other programs.

## How to recognise it

The output has no mark. The OFF form differs from a real OFF file by its first line, which has only the dimension, such as `3`, in place of the word `OFF`. The Mathematica form starts with a line that has only `{`.

## Versions and variants

| Option | Form |
|---|---|
| `o` | OFF form: points and faces |
| `Ft` | the same, with added points so that faces with many corners are cut up |
| `i` | only the corners of each face |
| `p` | only the points |
| `n` | the plane of each face |
| `m` | graphics commands for Mathematica |
| `FM` | graphics commands for Maple |
| `G` | commands for the viewer Geomview |
| `FD` | planes in the form of the program cdd |

## What opens it

| Program | What it does |
|---|---|
| Qhull | writes them; reads points |
| Geomview | reads the OFF form in three dimensions once the first line is taken away, and the `G` form as it is |
| Mathematica | reads the `m` form |
| Maple | meant to read the `FM` form; Qhull's manual says that this was not tested |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Qhull output options](https://github.com/qhull/qhull/blob/d1c2fc0caa5f644f3a0f220290d4a868c68ed4f6/html/qh-opto.htm)
- [Additional formats](https://github.com/qhull/qhull/blob/d1c2fc0caa5f644f3a0f220290d4a868c68ed4f6/html/qh-optf.htm)
- [Geomview output](https://github.com/qhull/qhull/blob/d1c2fc0caa5f644f3a0f220290d4a868c68ed4f6/html/qh-optg.htm)
- [Output routines in the source](https://github.com/qhull/qhull/blob/d1c2fc0caa5f644f3a0f220290d4a868c68ed4f6/src/libqhull/io.c)

## Samples

Qhull comes with the results of its own tests, for example [q_test-ok.txt](https://github.com/qhull/qhull/blob/d1c2fc0caa5f644f3a0f220290d4a868c68ed4f6/eg/q_test-ok.txt) and [q_benchmark-ok.txt](https://github.com/qhull/qhull/blob/d1c2fc0caa5f644f3a0f220290d4a868c68ed4f6/eg/q_benchmark-ok.txt).

## Original software

- [Qhull 2020.2](http://www.qhull.org/download/) for Windows and Unix, from its makers

## Related formats

- [Object File Format (Geomview OFF)](../o/object-file-format-off.md): the format after which the `o` form is named
- [TetGen files (NODE, POLY, SMESH, ELE, FACE, EDGE)](../t/tetgen.md): reads point lists in the form that Qhull uses

## Technical specification

### OFF form

```
dimension
points faces ridges
x y z
...
corners p1 p2 p3 ...
...
```

The first line has only the dimension. All points that were given to the program follow, one in a line, also those inside the body. Then comes a line for each face, with the number of its corners and the point numbers. The first point is number 0. In three dimensions the corners are in order around the face.

For a Voronoi diagram the points are the corners of the regions, and the first one, with −10.101 for each coordinate, stands for infinity. In place of the faces there is a line for each point that was given to the program, with the corners of its region.

### Mathematica form

For three dimensions:

```
{
Polygon[ { {x, y, z},
{x, y, z},
{x, y, z} } ],
...
}
```

In two dimensions there is a `Line[ { {x, y}, {x, y} } ]` for each side. (The spaces between the brackets are only here for reading.) The corners are moved onto the plane of the face, so that the same corner can have slightly different coordinates in neighbouring faces. The manual advises loading the file into a variable and showing it with `Graphics3D`.

The Maple form is alike, with `PLOT3D(POLYGONS(` at the start and square brackets around the points.

### Planes

The `n` form has a line with the dimension plus 1, a line with the number of faces, and a line for each face with the normal, which points outwards, and the offset. A point is outside if the sum of the products of its coordinates with the normal, plus the offset, is above 0.

## Open questions and notes

- Reading the `o` form with a program for OFF files fails unless the first line is removed or replaced.

## Sources

- [Qhull output options](https://github.com/qhull/qhull/blob/d1c2fc0caa5f644f3a0f220290d4a868c68ed4f6/html/qh-opto.htm)
- [Additional formats](https://github.com/qhull/qhull/blob/d1c2fc0caa5f644f3a0f220290d4a868c68ed4f6/html/qh-optf.htm)
- [Geomview output](https://github.com/qhull/qhull/blob/d1c2fc0caa5f644f3a0f220290d4a868c68ed4f6/html/qh-optg.htm)
- [Output routines in the source](https://github.com/qhull/qhull/blob/d1c2fc0caa5f644f3a0f220290d4a868c68ed4f6/src/libqhull/io.c)
