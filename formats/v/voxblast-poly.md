---
id: voxblast-poly
name: "VoxBlast polygon file"
also_known_as: ["Polygon data file"]
kinds: ["3D model or scene"]
extensions: ["poly"]
mime_types: []
platforms: []
developers: ["University of Iowa", "VayTek"]
first_released: "<=1998"
date_basis: "sourced limit: a NASA report names version 1.4 of 1998"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "original software", "date"]
---

# VoxBlast polygon file

VoxBlast shows volumes such as medical scans, and can draw surfaces, lines and text into them. The bodies to draw come from these text files: triangles with normals, lights and materials. The program came from the Image Analysis Facility of the University of Iowa.

## How to recognise it

The file is text with the lines `OBJECT n`, `VERTEX n`, `LIGHT n` and `MATERIAL n`, where n is a number. Lines of objects begin with codes such as `PO.SM.`.

## Versions and variants

A binary variant has `BINOBJECT n` and `BINVERTEX n` in place of the first two. Each is followed by a line `INCLUDE "name"`, and the data are in that second file. Its layout depends on the computer and is not described.

## What opens it

VoxBlast itself. No other program that opens these files was found.

## Documentation

- [Paul Bourke: Polygon data files](https://paulbourke.net/dataformats/poly/), a page of the VoxBlast User Reference Guide

## Samples

None recorded yet.

## Original software

- VoxBlast was sold by VayTek in Iowa City. No copy was found

## Related formats

None known.

## Technical specification

The four parts can come in any order, each only once. Capital and small letters count. Every number that points to an entry counts from 0.

**OBJECT**: one line for each object, `XX.YY.z material light v1 v2 v3`. The dots must be there even if `z` is empty.

| XX | Object |
|---|---|
| `PO` | filled triangle |
| `ME` | outline of a triangle |
| `LI` | line between the first two points |
| `TE` | text at the first point; the next line of the file is the text |
| `TA` | settings for text, in the five numbers: font (only 0), size in pixels, angle in degrees, position 0 to 8 (from upper left to lower right), −1 to flip it |
| `CL` | clear picture and depth |
| `ZC`, `IC` | clear only the depth, or only the picture |
| `EN` | end; every list needs it |

| YY | Style |
|---|---|
| `FL` | one colour, from the first point |
| `SM` | colour blended between the points |
| `TE` | colour taken from the volume where the object cuts it |
| `VC` | blended; the normals are used as red, green and blue |

`z` can hold a `w` (does not write to the depth buffer) and a `z` (does not compare with it).

**VERTEX**: x, y, z and a normal of length 1. The unit is a voxel, and 0, 0, 0 is the centre of the volume.

**LIGHT**: ambient strength, diffuse strength (0 to 1) and the direction of the light.

**MATERIAL**: diffuse red, green, blue; ambient red, green, blue; strength and exponent of the highlight; opacity (1 is solid).

## Open questions and notes

- The page at Paul Bourke was read by a scanner, so some letters are wrong: it has `P0` for `PO` and `Zc` for `ZC` in the list. The example has `PO`.
- In the example the last line, `EN.FL.`, has numbers without meaning.

## Sources

- [Paul Bourke: Polygon data files](https://paulbourke.net/dataformats/poly/)
- [NASA report that names VoxBlast 1.4](https://archive.org/details/NASA_NTRS_Archive_20000057395)
