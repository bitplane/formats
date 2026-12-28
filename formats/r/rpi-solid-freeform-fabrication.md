---
id: rpi-solid-freeform-fabrication
name: "RPI format for solid freeform fabrication"
also_known_as: ["RPI file format"]
kinds: ["3D model or scene"]
extensions: ["rpi"]
mime_types: []
platforms: []
developers: ["Rensselaer Design Research Center, Rensselaer Polytechnic Institute"]
first_released: "1991"
date_basis: "sourced: the year of the paper that presents the format"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["samples", "original software"]
---

# RPI format for solid freeform fabrication

A text format for solid models that are to be built in layers, what is now called 3D printing. Stephen Rock and Michael Wozny of Rensselaer Polytechnic Institute presented it in 1991 as an alternative to the [STL (stereolithography)](../s/stl-stereolithography.md) file, which repeats the coordinates of every corner and says nothing about which triangles meet. The authors write that it is not meant as a proposal for a standard.

## How to recognise it

There is no signature. The file is ASCII text, and the names of entities such as `FACETSOLID`, `VERTS`, `EDGES` and `FACES` begin a line, each with a number and a list of names and types after it that ends with `*`.

## Versions and variants

The paper compares three contents of the same kind of file: a full one with corners, edges, faces, neighbours and normals; a minimal one; and one that has as much as an STL file has. The full file took about half the space of the STL file of the same part. A binary form is named as a plan only.

## What opens it

No program that opens these files was found. The paper speaks of a test program of the authors, which read only a part of the entities.

## Documentation

- [A Flexible File Format for Solid Freeform Fabrication, Stephen J. Rock and Michael J. Wozny, 1991 (PDF)](https://utw10945.utweb.utexas.edu/Manuscripts/1991/1991-01-Rock.pdf)

## Samples

None recorded yet.

## Original software

No copy was found. The items of the Internet Archive were searched by title and maker. No page of the maker about it is known.

## Related formats

- [STL (stereolithography)](../s/stl-stereolithography.md): the format that it was to improve on

## Technical specification

A file is a row of entities. Each one begins with a head in this order:

| Size | Meaning |
|---|---|
| name of the entity | such as `VERTS` |
| number | how many records follow |
| pairs of name and type | the fields of one record, in their order |
| `*` | ends the head |

The records follow as plain values. So a file states which fields it has, and a reader can pass over an entity that it does not know. Types are `INT`, `FLT`, `DBL`, `STR` and `BIT`; a count in front of a type repeats it, as in `3DBL`, and that count may also come from a variable. Comments stand between `/*` and `*/`, and a backslash is the escape character.

| Entity | Fields |
|---|---|
| FACETSOLID | INDEX; begins a solid made of triangles. A `FACETSOLID` with no records ends it. |
| VERTS | INDEX, X, Y, Z |
| EDGES | INDEX, two corners V1 and V2, two faces F1 and F2 |
| FACES | INDEX, corners V1 to V3, edges E1 to E3, the neighbours F12, F23 and F31 across the edge between those corners, normal NX, NY, NZ |
| CUBOID, CYLINDER, CONE, SPHERE, TORI | INDEX, centre CX, CY, CZ, direction vectors D1 to D3, lengths L1 to L3, radii R, R1, R2; each shape takes those it needs |
| CSGOP | INDEX, operands I1 and I2, operation OP: union, intersection, difference or invert; invert uses I1 alone |
| TRANS | INDEX, MAT44: 16 numbers, the 4 by 4 matrix column by column |
| CSGROOT | ROOT: the top of the tree of operations |
| PROCESSDATA | part name, process, material and scan method, as strings |
| INCLUDE | FILE: another file to be read here |

The first corners of the example in the paper look like this:

- `VERTS 3582 INDEX INT X DBL Y DBL Z DBL *`
- `1 83.6787 121.7 27.7256`

Indices in the examples start at 1. References go by the INDEX field.

## Open questions and notes

The scan of the paper is poor in places, so the spelling of the rarer field names should be compared with the page images before a reader is written. No other description was searched for beyond this paper and its own references. A paper of 1992 by the same authors on finding the neighbours of triangles is on the same site; it was not opened for this page.

## Sources

- [A Flexible File Format for Solid Freeform Fabrication, Stephen J. Rock and Michael J. Wozny, 1991 (PDF)](https://utw10945.utweb.utexas.edu/Manuscripts/1991/1991-01-Rock.pdf)
