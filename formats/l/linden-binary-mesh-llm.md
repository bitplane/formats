---
id: linden-binary-mesh-llm
name: "Linden Binary Mesh (LLM)"
also_known_as: ["Linden Lab Mesh", "Second Life avatar mesh"]
kinds: ["3D model or scene"]
extensions: ["llm"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Linden Lab"]
first_released: "<=2003"
date_basis: "sourced limit: Second Life opened in 2003; whether its first version used these files is not known"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "date"]
---

# Linden Binary Mesh (LLM)

The viewer program of the virtual world Second Life keeps the standard bodies of its users' figures in LLM files: head, upper and lower body, hair, eyes, skirt. The files hold also the changes of form that the sliders of the appearance editor use. Models that users upload have a different format.

## How to recognise it

- The file begins with the text `Linden Binary Mesh 1.0`, filled with zeros to 24 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| llm-blender | import add-on for Blender |
| Second Life viewer | uses the files; it does not offer to open one |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Second Life viewer, official source: [llpolymesh.cpp](https://github.com/secondlife/viewer/blob/768bd273fa740761caa658319ad779e7519f8dd7/indra/llappearance/llpolymesh.cpp) (mesh) and [llpolymorph.cpp](https://github.com/secondlife/viewer/blob/768bd273fa740761caa658319ad779e7519f8dd7/indra/llappearance/llpolymorph.cpp) (changes of form)
- An independent importer in Python: [io_import_llm.py](https://github.com/Upliner/llm-blender/blob/ae0b9ca6f4f551b5d6c199ba7557f65308350a5d/io_import_llm.py)
- Linden Lab's wiki has a page "Avatar Appearance"; it does not let automatic readers in and was not opened for this page

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Second Life texture cache](../s/second-life-texture-cache.md)

## Technical specification

Numbers are little-endian; "float" is 4 bytes.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 24 | `Linden Binary Mesh 1.0` and zeros |
| 24 | 1 | 1 if there are weights for joints |
| 25 | 1 | 1 if there is a second set of texture coordinates |
| 26 | 12 | position, 3 floats |
| 38 | 12 | rotation, 3 angles as floats |
| 50 | 1 | order of rotation; the viewer reads it and then uses 0 |
| 51 | 12 | scale, 3 floats |
| 63 | 2 | count of vertices, *n* |
| 65 | 12 × *n* | positions |
|  | 12 × *n* | normals |
|  | 12 × *n* | binormals |
|  | 8 × *n* | texture coordinates |
|  | 8 × *n* | second texture coordinates, if there are any |
|  | 4 × *n* | weights, one float for each vertex, if there are any |
|  | 2 | count of triangles, *m* |
|  | 6 × *m* | triangles, three 16-bit vertex numbers from 0 |

If there are weights, a 16-bit count and that many joint names of 64 bytes follow. The whole part of a weight tells which two neighbouring joints move the vertex, and the fraction how much the second one counts.

**Changes of form.** Each has a name of 64 bytes, a 32-bit count, and for each vertex 48 bytes: the vertex number (32-bit) and 11 floats, the differences of position (3), normal (3), binormal (3) and texture coordinates (2). The name `End Morphs` closes the list and has no data.

**Shared vertices.** Then a 32-bit count can follow, and pairs of 32-bit numbers: a vertex and the vertex that it is the same as. They join vertices along a seam of the texture.

A file for a lower level of detail has only the triangles after the scale; the viewer takes the vertices from the full file.

## Open questions and notes

- The importer's author could not match the weights with the joint names. The importer gives weight *w* to groups in the way described above, and skips the shared vertices.

## Sources

- Date: <https://en.wikipedia.org/wiki/Second_Life>
- [llpolymesh.cpp](https://github.com/secondlife/viewer/blob/768bd273fa740761caa658319ad779e7519f8dd7/indra/llappearance/llpolymesh.cpp)
- [llpolymorph.cpp](https://github.com/secondlife/viewer/blob/768bd273fa740761caa658319ad779e7519f8dd7/indra/llappearance/llpolymorph.cpp)
- [io_import_llm.py](https://github.com/Upliner/llm-blender/blob/ae0b9ca6f4f551b5d6c199ba7557f65308350a5d/io_import_llm.py)
