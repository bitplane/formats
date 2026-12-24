---
id: edgebreaker-eb
name: "Edgebreaker EB (University of Victoria)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["eb"]
mime_types: []
platforms: []
developers: ["Yue Tang (University of Victoria)"]
first_released: "<=2018"
date_basis: "sourced limit: the oldest change in the [repository](https://github.com/uvic-aurora/edgebreaker)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["platform", "samples"]
---

# Edgebreaker EB (University of Victoria)

File of a student project at the University of Victoria that packs triangle meshes with the Edgebreaker method. The path over the triangles is stored as short bit codes, and the vertices are predicted from their neighbours and packed with arithmetic coding.

## How to recognise it

The first four bytes are `29 85 6D 96`. The top two bits of every number in the header are 0, so each 4-byte group starts with a byte below `40`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| encoder and decoder of the project | C++ source; read and write OFF |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [doc/main.tex](https://github.com/uvic-aurora/edgebreaker/blob/aea3d27495995f5ffda148e573c452825ebf55ec/doc/main.tex), the description that comes with the program

## Samples

None recorded yet.

## Original software

- [uvic-aurora/edgebreaker](https://github.com/uvic-aurora/edgebreaker/tree/aea3d27495995f5ffda148e573c452825ebf55ec), the source

## Related formats

- [Object File Format (Geomview OFF)](../o/object-file-format-off.md): the form of the mesh before and after
- [Edgebreaker mesh files (OV table and BEB)](../e/edgebreaker-ovtable.md): the older files for the same method

## Technical specification

The layout follows the decoder, not the description, see the notes. Bits are written highest first. A plain number is 32 bits with the high byte first; the top two bits are 0.

**Header, 64 bytes**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 696,610,198, the signature |
| 4 | 4 | table of codes: 1, 2 or 3 |
| 8 | 4 | length of the path in bits |
| 12 | 4 | number of vertices |
| 16 | 4 | number of holes |
| 20 | 4 | number of handles |
| 24 | 4 | number of entries in the table of offsets |
| 28 | 4 | bits for each x coordinate |
| 32 | 4 | bits for each y coordinate |
| 36 | 4 | bits for each z coordinate |
| 40 | 8 | step in x |
| 48 | 8 | step in y |
| 56 | 8 | step in z |

A step is stored as a whole number c and an exponent e. In the exponent the highest bit is 0, the next one is 1 for a positive exponent, and 30 bits hold the amount. The step is c / 2^e, or c × 2^e for a negative exponent.

**Path.** One code for each triangle, filled up to a whole byte at the end. After a C only C, S and R can follow, and those have codes of their own.

| Letter | After a C | Table 1 | Table 2 | Table 3 |
|---|---|---|---|---|
| C | 0 | 0 | 00 | 00 |
| S | 10 | 100 | 111 | 010 |
| R | 11 | 101 | 10 | 011 |
| L | - | 110 | 110 | 10 |
| E | - | 111 | 01 | 11 |

**Lists.** For each hole: the number of S triangles passed over and the number of vertices around the hole. For each handle: a position in the stack, an offset, and the number of S triangles passed over. For each entry of the table of offsets: the number of an S triangle and its offset.

**Vertices.** x, y and z of each vertex follow with binary arithmetic coding. Each value is a whole number: a sign bit, 1 for zero or more, which is coded with equal chances, and then the amount from the highest bit down, with chances that adapt. It is the difference to a prediction. If the neighbouring triangle has the shared edge a, b and the far corner d, the prediction is a + b - d. With only two known neighbours it is their mean, with one it is that neighbour, and without any it is 0. The sum times the step gives the coordinate.

## Open questions and notes

- The description says that the length of the path is in bytes and that a step is a number with 16 bits before and 16 after the point. It also leaves out the numbers of vertices and offsets and the bits per coordinate. The program does it as given here.
- The arithmetic coder comes from another library (SPL) whose source was not opened, so its exact arithmetic is not described here.
- No second reader was found.

## Sources

- [src/decoder.cpp](https://github.com/uvic-aurora/edgebreaker/blob/aea3d27495995f5ffda148e573c452825ebf55ec/src/decoder.cpp)
- [src/encoder.cpp](https://github.com/uvic-aurora/edgebreaker/blob/aea3d27495995f5ffda148e573c452825ebf55ec/src/encoder.cpp)
- [src/Utility.cpp](https://github.com/uvic-aurora/edgebreaker/blob/aea3d27495995f5ffda148e573c452825ebf55ec/src/Utility.cpp)
- [src/Context_selector.cpp](https://github.com/uvic-aurora/edgebreaker/blob/aea3d27495995f5ffda148e573c452825ebf55ec/src/Context_selector.cpp)
- [README.md](https://github.com/uvic-aurora/edgebreaker/blob/aea3d27495995f5ffda148e573c452825ebf55ec/README.md)
- [doc/main.tex](https://github.com/uvic-aurora/edgebreaker/blob/aea3d27495995f5ffda148e573c452825ebf55ec/doc/main.tex)
