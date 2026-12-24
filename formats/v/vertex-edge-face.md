---
id: vertex-edge-face
name: "VEF (vertices, edges, faces)"
also_known_as: ["Vertex-Edge-Face"]
kinds: ["3D model or scene"]
extensions: ["vef"]
mime_types: []
platforms: []
developers: []
first_released: "1999"
date_basis: "sourced limit: the date of the description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["developer", "samples", "developer"]
---

# VEF (vertices, edges, faces)

VEF is a plain text list of the points, edges and faces of a single body. It is less a fixed format than a habit: many people who work with polyhedra have written such files, each with small differences. Paul Bourke described the common core in January 1999.

## How to recognise it

There is no mark. The first line holds only a number, and that many lines with three numbers each follow.

## Versions and variants

Bourke lists these differences between files:

- vertices are numbered from 1 and not from 0
- each vertex has a label in front
- vertices have more than three coordinates, for bodies in higher dimensions; further parts for their cells may follow
- text after `#` is a comment
- the list of edges is missing
- faces are given as lists of edges and not of vertices

## What opens it

No program that opens these files was found.

## Documentation

- [Paul Bourke: VEF, Vertex - Edge - Face format](https://paulbourke.net/dataformats/vef/)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

[TRI (Paul Bourke)](../t/tri-paul-bourke.md) is a stricter list of the same kind, for triangles only.

## Technical specification

The file has three parts. Each starts with a line that holds the number of entries.

| Part | One line per entry |
|---|---|
| Vertices | x, y, z |
| Edges | the numbers of two vertices |
| Faces | the number of corners, then the number of each corner's vertex |

Numbers are parted by spaces or tabs. Vertices usually count from 0. Some programs need the corners of all faces in the same order, for example clockwise when seen from inside; the file does not say which.

## Open questions and notes

- No program that reads the format was found among the tools looked at. The files are easy to turn into others by hand.

## Sources

- [Paul Bourke: VEF, Vertex - Edge - Face format](https://paulbourke.net/dataformats/vef/)
