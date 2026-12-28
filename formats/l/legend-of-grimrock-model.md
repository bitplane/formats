---
id: legend-of-grimrock-model
name: "Legend of Grimrock model (MODEL)"
also_known_as: ["MDL1"]
kinds: ["3D model or scene"]
extensions: ["model"]
mime_types: []
platforms: ["Windows"]
developers: ["Almost Human"]
first_released: "<=2012"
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

# Legend of Grimrock model (MODEL)

Model file of the role-playing game Legend of Grimrock. It holds a tree of nodes, and a node can carry a mesh with materials and bones.

## How to recognise it

The file begins with `MDL1` and the number 2 in 4 bytes, low byte first. Each mesh begins with `MESH`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Game Extractor | shows the models |
| LibreGrimrock | reconstruction of the game's Linux engine that reads the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Reader in the project Sapphire: [GrimrockModelLoader.cpp](https://github.com/oferrun/Sapphire_Old/blob/60ad72b9d8c6b8a1d9aaf33a1af287f715e412d4/src/GrimrockModelLoader.cpp)
- Reader in LibreGrimrock: [Model.cpp](https://github.com/morgothaufheroin88/LibreGrimrock/blob/6d861f26eb4572083f2ffeddd0a006d55137c661/src/engine/Model.cpp)
- Game Extractor: [Viewer_DAT_GRA2_MODEL_MDL1.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_GRA2_MODEL_MDL1.java)

## Samples

None recorded yet.

## Original software

- [Legend of Grimrock](https://store.steampowered.com/app/207170/Legend_of_Grimrock/) (Almost Human, 2012, Windows), on Steam
- [Legend of Grimrock](https://www.gog.com/en/game/legend_of_grimrock) at GOG
- [Legend of Grimrock 2.1.0](https://archive.org/details/legend-of-grimrock-gog-2.1.0) (2012, Linux)
- [Legend of Grimrock, beta](https://archive.org/details/legend-of-grimrock-beta-207171-steam2-prototypes)
- [Legend of Grimrock II](https://archive.org/details/legendofgrimrockii-2014) (2014)

None of them was opened for this page.

## Related formats

None known.

## Technical specification

All numbers have 4 bytes, low byte first. A text is its length in 4 bytes followed by the characters. A matrix is 12 floating-point numbers: the three axes and then the shift.

**File:** `MDL1`, version 2, number of nodes, nodes.

**Node:** name (text), matrix from the node to its parent, index of the parent (−1 for none), kind (−1 for an empty node, 0 for a mesh). A mesh follows if the kind is 0.

**Mesh**

1. `MESH`, version 2, number of corner points.
2. Fifteen arrays for the corner points: position, normal, tangent, bitangent, colour, eight sets of texture coordinates, bone indices, bone weights. Each has the kind of number (0 = 1 byte, 1 = 2 bytes, 2 = 4 bytes, 3 = floating point), the numbers per corner point, the bytes per corner point, and the data. If the bytes per corner point are 0, the array is absent.
3. Number of indices, then indices of 4 bytes.
4. Number of segments. Each has a material name (text), the number 2 for triangles, the first index and the number of triangles.
5. Centre and radius of a sphere around the mesh, lowest and highest corner of a box around it.
6. Number of bones. Each has the index of its node and a matrix that takes a point from the mesh into the bone in rest position.
7. Three numbers for a glow colour that is no longer used, and one byte that says whether the mesh throws a shadow.

## Open questions and notes

- The three readers agree on the parts described here.

## Sources

- Date: <https://en.wikipedia.org/wiki/Legend_of_Grimrock>
- [GrimrockModelLoader.cpp](https://github.com/oferrun/Sapphire_Old/blob/60ad72b9d8c6b8a1d9aaf33a1af287f715e412d4/src/GrimrockModelLoader.cpp)
- [Model.cpp](https://github.com/morgothaufheroin88/LibreGrimrock/blob/6d861f26eb4572083f2ffeddd0a006d55137c661/src/engine/Model.cpp)
- [Viewer_DAT_GRA2_MODEL_MDL1.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_GRA2_MODEL_MDL1.java)
