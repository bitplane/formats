---
id: darkest-of-days-mesh
name: "Darkest of Days mesh (MESH)"
also_known_as: []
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
needs: ["date", "samples", "original software"]
---

# Darkest of Days mesh (MESH)

Meshes of the shooter Darkest of Days. A file has several named parts, each with its points and triangles.

## How to recognise it

There is no mark: the first 4 bytes are zero and the number of parts follows.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Game Extractor | shows the meshes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [Viewer_CAGE_MESH.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_CAGE_MESH.java)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The file begins with 4 zero bytes and the number of parts (4 bytes). Each part has:

1. its name, ended by a zero byte;
2. the number of points (4 bytes) and the number 1 (2 bytes);
3. the points, 3 floating-point numbers each;
4. 12 bytes for each point, not known, perhaps the normals;
5. several more blocks with 8, 12 or 32 bytes for each point. Numbers of 2 bytes in front of them tell whether they are there;
6. the number of indices (4 bytes) and the indices, 4 bytes each, three for a triangle.

## Open questions and notes

- The author of the reader did not know which block has the texture coordinates.
- No second reader was looked for.

## Sources

- Date: <https://en.wikipedia.org/wiki/Darkest_of_Days>
- [Viewer_CAGE_MESH.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_CAGE_MESH.java)
