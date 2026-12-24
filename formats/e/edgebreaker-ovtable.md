---
id: edgebreaker-ovtable
name: "Edgebreaker mesh files (OV table and BEB)"
also_known_as: ["OVTable", "Opposite Vertex table", "BEB"]
kinds: ["3D model or scene"]
extensions: ["ov", "beb"]
mime_types: []
platforms: ["Linux"]
developers: ["Georgia Institute of Technology", "Dinesh Shikhare"]
first_released: "<=2001"
date_basis: "sourced limit: the page with the programs is dated 29 May 2001, [Edgebreaker software](https://faculty.cc.gatech.edu/~jarek/edgebreaker/eb/EBsoftware.html)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Edgebreaker mesh files (OV table and BEB)

Edgebreaker is a method of packing the triangles of a mesh into very few bits. It walks over the surface from triangle to triangle and writes one of five letters for each. Jarek Rossignac's group at Georgia Tech published small programs for it in 2001. They read a plain table of corners, the OV table, and write the packed mesh as three text files. Dinesh Shikhare turned them into a package that writes a single binary file, `.beb`, instead.

## How to recognise it

Neither file has a signature. An `.ov` file is plain text: a line with one number, then pairs of whole numbers separated by a comma, then another single number and lines with three coordinates.

A `.beb` file starts with a byte that is 0 or 1. The next numbers of 4 bytes are small and must fit the length of the file, see below.

## Versions and variants

| File | Contents |
|---|---|
| `.ov` | the mesh before packing, text |
| `clers.txt`, `vertices.txt`, `handles.txt` | the packed mesh in the programs of Georgia Tech, text |
| the same and `dummy.txt` | the packed mesh in the package of Dinesh Shikhare, text |
| `.beb` | the four files in one, binary; added on 4 July 2001 |

## What opens it

| Program | What it does |
|---|---|
| EBCompression, EBDecompression | the two C++ programs of Georgia Tech, with source |
| Shikhare's package | compresses and unpacks, with source; converts from OFF |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Edgebreaker software](https://faculty.cc.gatech.edu/~jarek/edgebreaker/eb/EBsoftware.html), the page of the group with the description of the files
- [EBCompression.cpp](https://faculty.cc.gatech.edu/~jarek/edgebreaker/eb/EBCompression.cpp) and [EBDecompression.cpp](https://faculty.cc.gatech.edu/~jarek/edgebreaker/eb/EBDecompression.cpp), the programs
- [README of Shikhare's package](https://github.com/abbaselmas/EdgeBreaker/blob/cfd6861d3f12a64c3cb8b42ee9ac9c44739064da/README.txt)

## Samples

- [Folder `data`](https://github.com/abbaselmas/EdgeBreaker/tree/cfd6861d3f12a64c3cb8b42ee9ac9c44739064da/data) in a copy of Shikhare's package, with `.ov` and `.beb` files (not opened)

## Original software

- [Programs of Georgia Tech](https://faculty.cc.gatech.edu/~jarek/edgebreaker/eb/)
- [Copy of Shikhare's package](https://github.com/abbaselmas/EdgeBreaker/tree/cfd6861d3f12a64c3cb8b42ee9ac9c44739064da)

## Related formats

- [Object File Format (Geomview OFF)](../o/object-file-format-off.md): the format that the package converts from
- [Edgebreaker EB (University of Victoria)](../e/edgebreaker-eb.md): a different file for the same method, from the University of Victoria

## Technical specification

**OV table.** The file holds, as text:

1. the number of triangles, n
2. 3 n lines `vertex, opposite corner`, three for each triangle
3. the number of vertices
4. one line `x y z` for each vertex

Vertices and corners count from 0. Corner c belongs to triangle c / 3, rounded down. The next corner in the same triangle is the one after it, and after the third comes the first. The opposite corner is the one that lies across the shared edge in the neighbouring triangle. The surface must be closed, with all triangles turned the same way, or have one hole. A hole is closed beforehand with an extra "dummy" vertex joined to its rim.

**Packed text files.** `clers.txt` starts with the word `MANIFOLD` for a closed surface or `TPATCH` for one with a hole. Then come the number of triangles around the first vertex and one letter per line: C, L, E, R or S. The triangles around the first vertex are not written. `vertices.txt` has x, y and z of the vertices in the order in which the walk meets them. `handles.txt` lists pairs of corners that must be glued together, for bodies with holes through them. `dummy.txt` gives the numbers of the dummy vertices.

**BEB.** All numbers are in the byte order of the machine that wrote them, so low byte first on a PC.

| Size | Meaning |
|---|---|
| 1 | type: 0 closed surface, 1 surface with a hole |
| 4 | number of triangles around the first vertex |
| 4 | number of letters |
| 4 | number of bytes with letters, b |
| b | letters as bits, the highest bit of a byte first |
| 4 | number of handles |
| 8 each | two corners to glue |
| 4 | number of vertices |
| 12 each | x, y and z as 32-bit floating-point numbers |
| 4 | number of dummy vertices |
| 4 each | number of the dummy vertex |

| Letter | Bits |
|---|---|
| C | 0 |
| S | 100 |
| R | 101 |
| L | 110 |
| E | 111 |

The letters for the triangles around the first vertex are not stored. The reader puts them back in front of the others: C for all but two of them, then one R.

## Open questions and notes

- The page of Georgia Tech says that the vertices are stored as differences to a prediction. In the published programs that call is switched off, and plain coordinates are written.
- A comment in Shikhare's source names two more types, 2 for a patch inside a surface and 3 for one with several holes. His program always writes 0, also for a surface with a hole.
- The two sets of programs share code, so they are not independent of each other.

## Sources

- [src/EBBinStreamIO.C](https://github.com/abbaselmas/EdgeBreaker/blob/cfd6861d3f12a64c3cb8b42ee9ac9c44739064da/src/EBBinStreamIO.C)
- [inc/EBBinStreamIO.h](https://github.com/abbaselmas/EdgeBreaker/blob/cfd6861d3f12a64c3cb8b42ee9ac9c44739064da/inc/EBBinStreamIO.h)
- [src/EBLabelStream.C](https://github.com/abbaselmas/EdgeBreaker/blob/cfd6861d3f12a64c3cb8b42ee9ac9c44739064da/src/EBLabelStream.C)
- [inc/EBdatatypes.h](https://github.com/abbaselmas/EdgeBreaker/blob/cfd6861d3f12a64c3cb8b42ee9ac9c44739064da/inc/EBdatatypes.h)
- [src/EBCSaveFiles.C](https://github.com/abbaselmas/EdgeBreaker/blob/cfd6861d3f12a64c3cb8b42ee9ac9c44739064da/src/EBCSaveFiles.C)
- [src/EBDCLoadFiles.C](https://github.com/abbaselmas/EdgeBreaker/blob/cfd6861d3f12a64c3cb8b42ee9ac9c44739064da/src/EBDCLoadFiles.C)
- [data/README.txt](https://github.com/abbaselmas/EdgeBreaker/blob/cfd6861d3f12a64c3cb8b42ee9ac9c44739064da/data/README.txt)
- [Edgebreaker software](https://faculty.cc.gatech.edu/~jarek/edgebreaker/eb/EBsoftware.html)
- [EBCompression.cpp](https://faculty.cc.gatech.edu/~jarek/edgebreaker/eb/EBCompression.cpp)
- [EBDecompression.cpp](https://faculty.cc.gatech.edu/~jarek/edgebreaker/eb/EBDecompression.cpp)
- [README of Shikhare's package](https://github.com/abbaselmas/EdgeBreaker/blob/cfd6861d3f12a64c3cb8b42ee9ac9c44739064da/README.txt)
