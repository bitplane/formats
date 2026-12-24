---
id: jmesh
name: "JMesh"
also_known_as: ["JMesh", "JSON mesh", "Binary JMesh"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["jmsh", "bmsh"]
mime_types: ["application/jmesh-text", "application/jmesh-binary"]
platforms: ["independent"]
developers: ["Qianqian Fang"]
first_released: "<=2011"
date_basis: "sourced limit: the first year in the copyright line of the specification"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "second reader"]
---

# JMesh

JMesh stores meshes for science and engineering as JSON. It has fixed names for lists of points, triangles, tetrahedra and other elements, for simple bodies such as spheres and boxes, and for bodies made by joining or cutting others. The author presents it as an open meeting point for the many mesh formats that only one program can read.

## How to recognise it

The file is JSON with names that begin with `Mesh`, `Shape` or `CSG`, for example `"MeshVertex3"` or `"MeshNode"`.

## Versions and variants

- **Text form**, ending `.jmsh`: plain JSON.
- **Binary form**, ending `.bmsh`: the same tree in a binary JSON. The specification builds on UBJSON. The writer in Iso2Mesh uses BJData, a descendant of it.

## What opens it

| Program | What it does |
|---|---|
| Iso2Mesh | toolbox for MATLAB and Octave from the same author |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [JMesh specification](https://github.com/NeuroJSON/jmesh/blob/6d1eccbf0857fefd5dcd50c8726e808958cbaa15/JMesh_specification.md), a draft of version 1
- [savejmesh.m](https://github.com/fangq/iso2mesh/blob/f1b06e24996e16108d5f233d66f9592fe1173925/savejmesh.m) of Iso2Mesh, the writer

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Gmsh mesh (MSH)](../g/gmsh-mesh.md) is a wide-spread mesh format for the same field.
- [Object File Format (Geomview OFF)](../o/object-file-format-off.md) and [PLY Polygon File Format](../p/ply-polygon-file-format.md) are named in the specification as formats that can do less.

## Technical specification

A list can be written directly, or as an object with the list under `Data` and further values under `Properties`. Lists can also be written in the compact form of the JData specification, with type, size and data.

| Name | Content |
|---|---|
| `MeshVertex1` … `MeshVertex4` | points with one to four coordinates |
| `MeshNode` | points, with further columns of values |
| `MeshEdge`, `MeshPolyLine` | lines |
| `MeshTri3`, `MeshQuad4` | surfaces of triangles and four-sided pieces |
| `MeshPLC` | surfaces with any number of corners |
| `MeshSurf`, `MeshPoly` | the same, with further values |
| `MeshTet4`, `MeshHex8`, `MeshPyramid5`, `MeshTet10` | solid elements |
| `MeshElem` | solid elements, with further columns of values |
| `MeshBSpline2D`, `MeshNURBS` | curves and curved surfaces |
| `ShapeBox3`, `ShapeSphere`, `ShapeCylinder`, … | simple bodies |
| `CSGUnion`, `CSGIntersect`, `CSGSubtract` | bodies joined, common part, difference |
| `MeshGroup`, `MeshObject`, `MeshPart` | groups with a name |

Elements name their points by number, and the first point has the number **1**. In `MeshPolyLine` a 0 ends one line and begins the next.

## Open questions and notes

- The order of the corners of a triangle is not fixed in the passages read.
- The writer in Iso2Mesh and the specification come from the same author. No reader by others was compared.

## Sources

- Date: <https://github.com/NeuroJSON/jmesh/blob/6d1eccbf0857fefd5dcd50c8726e808958cbaa15/JMesh_specification.md>
- [JMesh specification](https://github.com/NeuroJSON/jmesh/blob/6d1eccbf0857fefd5dcd50c8726e808958cbaa15/JMesh_specification.md)
