---
id: videoscape-3d-geo
name: "VideoScape 3D object (GEO)"
also_known_as: ["3DG1", "GOUR", "VideoScape"]
kinds: ["3D model or scene"]
extensions: ["geo", "obj"]
mime_types: []
platforms: ["Amiga"]
developers: ["Aegis", "Allen Hastings"]
first_released: "<=1987"
date_basis: "sourced limit: the year of version 1.0 of VideoScape 3D, by its copy on archive.org"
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

# VideoScape 3D object (GEO)

A very simple text format for meshes with coloured faces. It comes from VideoScape 3D, the Amiga program by Allen Hastings that later grew into LightWave 3D. Blender kept the format alive: old versions wrote and read it, and added types of their own for lamps and curves, some of them with the ending `.obj`.

## How to recognise it

The first line is the word `3DG1`. Files may also start with `GOUR`, `3DG2` or `3DG3`.

## Versions and variants

| First word | Contents |
|---|---|
| `3DG1` | a mesh with a colour for each face; the original format |
| `GOUR` | a mesh with a colour for each point; who added it isn't known |
| `3DG2` | lamps; from Blender |
| `3DG3` | curves and surfaces; from Blender |

## What opens it

| Program | What it does |
|---|---|
| Blender | version 2.49 and older ones wrote `3DG1` and read all four kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Max Gilead and Paul Bourke: description of the format](https://paulbourke.net/dataformats/geo/)
- [Blender 2.49: the reader and writer](https://github.com/blender/blender/blob/00f3356d5f4c1705829a959961e4812d7c9a7821/source/blender/blenkernel/intern/exotic.c)
- [Wikipedia: LightWave 3D](https://en.wikipedia.org/wiki/LightWave_3D)

## Samples

From the LightWave 3D 7.5 developer kit, in the source of a game engine:

- [`pyramid.geo`](https://github.com/OpenXRay/xray-15/blob/ad7b68b700d73abf6487675ab5905c06617a714a/cs/sdk/3d_sdk/lw/ver-7.5/sample/vidscape/pyramid.geo) (122 bytes)
- [`colortest.geo`](https://github.com/OpenXRay/xray-15/blob/ad7b68b700d73abf6487675ab5905c06617a714a/cs/sdk/3d_sdk/lw/ver-7.5/sample/vidscape/colortest.geo) (1,277 bytes)
- [`ball.geo`](https://github.com/OpenXRay/xray-15/blob/ad7b68b700d73abf6487675ab5905c06617a714a/cs/sdk/3d_sdk/lw/ver-7.5/sample/vidscape/ball.geo) (4,964 bytes)

## Original software

- [Aegis VideoScape 3D 1.0](https://archive.org/details/Aegis_VideoScape_3D_v1.0_1987_Aegis), Aegis, 1987, Amiga, disk image

## Related formats

- [LightWave object](../l/lightwave-object.md): the format of the program that followed

## Technical specification

**`3DG1`**

1. the word `3DG1`
2. the number of points
3. one line per point: x, y and z
4. one line per face: number of corners, the numbers of the points (counted from 0), and a colour

There is no count of the faces; they go on to the end of the file. The colour is a hexadecimal number with blue in the highest byte: `0x0000FF` is red and `0xFF0000` is blue. Blender keeps only the upper four bits of each part.

**`GOUR`** has the same first three parts, but each point line has the colour at its end, and the face lines have none.

**`3DG2`** has the number of lamps, and for each: its type (0 point, 1 spot, 2 sun), size of the cone in degrees and how soft its edge is, red, green, blue and strength, position, and direction.

**`3DG3`** has a type (5 surface, otherwise a curve), the number of parts, two numbers for thickness (the value times 500), a 4 × 4 matrix, and the parts. A part has its type (0 straight lines, 1 Bezier, 4 NURBS), and then in pairs for both directions: number of points, resolution, order, and whether it is closed. A Bezier point has three positions and two numbers for the kind of handle. Other points are x, y, z and weight. NURBS end with the knots; there are order + points of them in each direction, and order - 1 more if the curve is closed.

## Open questions and notes

The description says that the axes are left-handed with y up, and that corners run clockwise. It is based on the manual of Blender, not on papers of Aegis. It says that Blender doesn't know `GOUR`, but the source of version 2.49 has code that reads it.

Blender turns faces with more than four corners into loose edges.

A program from the Amiga's time, `vs2pr`, converts between VideoScape and PageRender 3D. Its description is on Aminet: <http://aminet.net/gfx/conv/vs2pr.readme>.

## Sources

- [Max Gilead and Paul Bourke: description of the format](https://paulbourke.net/dataformats/geo/)
- [Blender 2.49: the reader and writer](https://github.com/blender/blender/blob/00f3356d5f4c1705829a959961e4812d7c9a7821/source/blender/blenkernel/intern/exotic.c)
- [Wikipedia: LightWave 3D](https://en.wikipedia.org/wiki/LightWave_3D)
- Date: [Aegis VideoScape 3D 1.0](https://archive.org/details/Aegis_VideoScape_3D_v1.0_1987_Aegis), 1987, on archive.org
