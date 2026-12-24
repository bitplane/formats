---
id: sculptgl-sgl
name: "SculptGL scene"
also_known_as: ["SGL"]
kinds: ["3D model or scene"]
extensions: ["sgl"]
mime_types: []
platforms: ["Web browser"]
developers: ["Stéphane Ginier"]
first_released: "2014"
date_basis: "first version of the exporter in the program's repository, 24 November 2014"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# SculptGL scene

SculptGL is a sculpting program that runs in a web browser. Its own files hold the whole scene: the view settings and every mesh with its colours and materials.

## How to recognise it

There is no mark. The first four bytes are the version as a 32-bit number, so a file of the present version starts with `03 00 00 00`.

## Versions and variants

The present program writes version 3 and still reads the earlier ones. Since version 2 a file also holds the settings of the view and of each mesh. In versions 1 and 2 a negative fourth corner marks a triangle; version 3 uses the largest 32-bit number instead.

## What opens it

| Program | What it does |
|---|---|
| SculptGL | reads and writes the files; free, runs in the browser |
| Blender-SculptGL-Importer | reads version 3 into Blender |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The program's own [writer](https://github.com/stephomi/sculptgl/blob/8e45dafc0f7906e5238dfffc1a2df742bd25f29d/src/files/ExportSGL.js) and [reader](https://github.com/stephomi/sculptgl/blob/8e45dafc0f7906e5238dfffc1a2df742bd25f29d/src/files/ImportSGL.js); the value that marks a triangle is in [Utils.js](https://github.com/stephomi/sculptgl/blob/8e45dafc0f7906e5238dfffc1a2df742bd25f29d/src/misc/Utils.js).
- An independent reader: [Blender-SculptGL-Importer](https://github.com/3DI70R/Blender-SculptGL-Importer/blob/a8fe41648302e79080d341024e8487fc35c5c77f/__init__.py).

## Samples

None recorded yet.

## Original software

The [description of the repository](https://github.com/stephomi/sculptgl/blob/8e45dafc0f7906e5238dfffc1a2df742bd25f29d/README.md) links the program, which runs in the browser free of charge.

## Related formats

SculptGL also exchanges models as [OBJ](../w/wavefront-obj.md), [PLY](../p/ply-polygon-file-format.md) and [STL](../s/stl-stereolithography.md).

## Technical specification

The whole file is a row of 32-bit values, floats and whole numbers mixed. The program writes them in the byte order of the machine, which in practice means low byte first.

### Head

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | version, 3 |
| 4 | 4 | grid shown |
| 8 | 4 | line of symmetry shown |
| 12 | 4 | contour shown |
| 16 | 4 | kind of projection of the camera |
| 20 | 4 | mode of the camera |
| 24 | 4 | field of view (float) |
| 28 | 4 | turning about a chosen point switched on |
| 32 | 4 | number of meshes |

In a file older than version 2 the number of meshes follows the version directly.

### One mesh

| Size | Meaning |
|---|---|
| 4 | kind of shader (since version 2) |
| 4 | number of the matcap picture (since version 2) |
| 4 | wire frame shown (since version 2) |
| 4 | flat shading (since version 2) |
| 4 | opacity (float, since version 2) |
| 12 | centre (three floats) |
| 64 | matrix (sixteen floats) |
| 4 | scale (float) |
| 4 | number of vertices, followed by three floats for each |
| 4 | number of colours, followed by three floats for each |
| 4 | number of materials, followed by three floats for each |
| 4 | number of faces, followed by four 32-bit vertex numbers for each |
| 4 | number of texture coordinates, followed by two floats for each |
| 4 | number of faces in the texture, followed by four 32-bit numbers for each |

Vertices count from 0. A face is a quadrangle; for a triangle the fourth number is `FFFFFFFF`. Colours and materials belong to the vertices.

## Open questions and notes

- The importer for Blender takes the opacity for a whole number; the program writes a float. The importer does not use the value.
- That importer warns that SculptGL can write faces that name the same vertex twice, and it drops the double ones.
- It turns the axes from y pointing up to z pointing up: (x, y, z) becomes (x, -z, y).

## Sources

- [writer](https://github.com/stephomi/sculptgl/blob/8e45dafc0f7906e5238dfffc1a2df742bd25f29d/src/files/ExportSGL.js)
- [reader](https://github.com/stephomi/sculptgl/blob/8e45dafc0f7906e5238dfffc1a2df742bd25f29d/src/files/ImportSGL.js)
- [Utils.js](https://github.com/stephomi/sculptgl/blob/8e45dafc0f7906e5238dfffc1a2df742bd25f29d/src/misc/Utils.js)
- [Blender-SculptGL-Importer](https://github.com/3DI70R/Blender-SculptGL-Importer/blob/a8fe41648302e79080d341024e8487fc35c5c77f/__init__.py)
