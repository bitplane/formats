---
id: darkest-of-days-mesh
name: "Marmoset engine mesh (Darkest of Days, MESH)"
also_known_as: ["Darkest of Days mesh", "8monkey Marmoset mesh", "Stooge exporter mesh"]
kinds: ["3D model or scene"]
extensions: ["mesh"]
mime_types: []
platforms: ["Windows"]
developers: ["8monkey Labs"]
first_released: "<=2009"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Marmoset engine mesh (Darkest of Days, MESH)

Meshes of the engine that 8monkey Labs made for the shooter Darkest of Days. A file has several named parts, one for each material, each with its points and triangles. The company also gave out exporters for modelling programs.

## How to recognise it

There is no mark: the first 4 bytes are normally zero and the number of parts follows.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Game Extractor | shows the meshes |
| Stooge exporter by 8monkey Labs | writes the format from Maya; its source is published together with the description of the format |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`meshformat.txt`](https://github.com/cookgreen/StoogeExport3dsMax/blob/b999b514d804f21a8912cc4e81f477be83b6d7b1/meshformat.txt): the maker's own description, by Jeff Russell, 2010
- [`readme.txt`](https://github.com/cookgreen/StoogeExport3dsMax/blob/b999b514d804f21a8912cc4e81f477be83b6d7b1/readme.txt) of the exporter
- Game Extractor: [Viewer_CAGE_MESH.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_CAGE_MESH.java)

## Samples

None recorded yet.

## Original software

- [Darkest of Days](https://archive.org/details/Darkest_of_Days_CSF), 8monkey Labs, 2009, the files of the edition at Steam, for Windows. No file with the ending `.mesh` stands openly in its list

It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. Whole numbers have 4 bytes if nothing else is said, the others are floating-point numbers of 4 bytes. The file begins with flags, normally 0, and the number of parts. Each part has, in this order:

| Field | Contents |
|---|---|
| name | text ended by a zero byte; it is the name of a material in the `.rig` file |
| number of points | whole number |
| positions | a number of 2 bytes that is not 0 if they are there; then 3 numbers for each point |
| normals | the same |
| colours | a number of 2 bytes: 3 or 4 values for each point, or 0 if there are none; then the values red, green, blue and alpha |
| texture coordinates | number of sets (2 bytes); for each set the number of values for a point (2 bytes) and the values |
| tangents | a number of 2 bytes: 0, 3 or 4 values for each point; then the values |
| second tangents | the same |
| bones | a number of 2 bytes, always 4 or 0; then all weights, and after them all numbers of the bones as whole numbers |
| other values | number of kinds (2 bytes); for each kind a name, the number of values for a point (2 bytes) and the values |
| triangles | number of indices, which must not be 0, and the indices, 4 bytes each, three for a triangle |

## Open questions and notes

- Game Extractor was written without the maker's description. It steps over 12 bytes for each point after the positions, which are the normals, and over the blocks between them and the triangles.
- The exporter also writes `.rig` files with the materials, and skeletons and animations. Their layout is not described in the text.

## Sources

- Date: <https://en.wikipedia.org/wiki/Darkest_of_Days>
- [Viewer_CAGE_MESH.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_CAGE_MESH.java)
