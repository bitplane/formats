---
id: doom-3-bfg-binary-model
name: "Binary render model (Doom 3 BFG Edition)"
also_known_as: ["BRM", "blwo", "bmd5mesh"]
kinds: ["3D model or scene"]
extensions: ["blwo", "bmd5mesh"]
mime_types: []
platforms: ["Windows", "PlayStation 3", "Xbox 360"]
developers: ["id Software"]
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
needs: ["samples"]
---

# Binary render model (Doom 3 BFG Edition)

Ready-made models in the resource files of Doom 3: BFG Edition (2012). The game turns its LightWave objects and MD5 meshes into this form, which loads faster. The ending is the old one with a `b` in front.

## How to recognise it

The file starts with the letters `BRM` and the version 108 (0x6C, a small `l`).

## Versions and variants

- **Static models** (`.blwo` from LightWave objects) have only the first part.
- **Models with bones** (`.bmd5mesh` from MD5 meshes) have a second part that starts with `5DM` and the version 106 (0x6A).

## What opens it

| Program | What it does |
|---|---|
| [Doom 3 BFG Edition](https://github.com/id-Software/DOOM-3-BFG) | the source of the game, published by its maker: reads and writes both |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the points and faces, without textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Doom 3 BFG Edition, `Model.cpp`](https://github.com/id-Software/DOOM-3-BFG/blob/8aef31523b2b259a28e1cfeb4b27481d4b40a289/neo/renderer/Model.cpp): the first part, function `LoadBinaryModel`
- [Doom 3 BFG Edition, `Model_md5.cpp`](https://github.com/id-Software/DOOM-3-BFG/blob/8aef31523b2b259a28e1cfeb4b27481d4b40a289/neo/renderer/Model_md5.cpp): the second part
- [`DrawVert.h`](https://github.com/id-Software/DOOM-3-BFG/blob/8aef31523b2b259a28e1cfeb4b27481d4b40a289/neo/idlib/geometry/DrawVert.h), [`Model.h`](https://github.com/id-Software/DOOM-3-BFG/blob/8aef31523b2b259a28e1cfeb4b27481d4b40a289/neo/renderer/Model.h), [`File.cpp`](https://github.com/id-Software/DOOM-3-BFG/blob/8aef31523b2b259a28e1cfeb4b27481d4b40a289/neo/framework/File.cpp) and [`Swap.h`](https://github.com/id-Software/DOOM-3-BFG/blob/8aef31523b2b259a28e1cfeb4b27481d4b40a289/neo/idlib/Swap.h): sizes and byte order
- [Game Extractor, `Viewer_RESOURCES_BLWO_BRML.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RESOURCES_BLWO_BRML.java) and [`Viewer_RESOURCES_BMD5MESH_BRML.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RESOURCES_BMD5MESH_BRML.java)

## Samples

None recorded yet.

## Original software

- [Doom 3 at Steam](https://store.steampowered.com/app/208200/DOOM_3/), id Software, October 2012, for Windows, for sale. This is the BFG Edition under its present name

## Related formats

- [LightWave object](../l/lightwave-object.md): one of the forms the models are made from

## Technical specification

The byte order is mixed. Whole numbers have the **high byte first**. The exceptions with the low byte first are the length of a text, and in the first part of the file the floating point numbers. A text is a length (4 bytes) and the letters. A yes or no is one byte. Whole numbers have 4 bytes if nothing else is said.

**First part**

`BRM` and 108, the time of the file that it was made from (8 bytes, by the remarks in Game Extractor), and the number of surfaces. For each surface:

1. number of the surface, name of the material (text), then a yes or no: is there a mesh? If no, the surface ends here
2. smallest and largest corner of a box around it (6 floating point numbers)
3. a number that isn't used, then four times yes or no: make normals, tangents are ready, closed hull, indexes borrowed from elsewhere
4. number of points, and a second number that is 0 if the points are missing. Then the points, 32 bytes each:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | x, y, z (floating point, low byte first) |
| 12 | 4 | place on the texture: two floating point numbers of 2 bytes, high byte first |
| 16 | 4 | normal, one byte each, and a byte to spare |
| 20 | 4 | tangent, one byte each; the fourth is the sign of the third axis |
| 24 | 4 | colour |
| 28 | 4 | second colour; in models with bones the weights of the bones |

5. a number n, then n points for shadows, 16 bytes each (4 floating point numbers)
6. number of indexes, then the indexes, 2 bytes each, three for a triangle
7. a number; if it isn't 0, the same count of indexes again, where points in the same place have the same number
8. number of mirrored points, then a number for each
9. number of doubled points, then two numbers for each
10. number of outline edges, then 8 bytes for each: two triangle numbers and two point numbers, 2 bytes each
11. a yes or no. If yes, for each point two point numbers (2 bytes each) and three floating point numbers
12. three numbers for the shadows: indexes without front caps, indexes without caps, bits of the planes

After the last surface follow: the box around the whole model (6 floating point numbers), three numbers (number of overlays, frame of the last change, frame of the last use), the name of the model (text), and nine times yes or no.

**Second part**, only for models with bones. Here floating point numbers have the high byte first too.

1. `5DM` and 106
2. number of bones. For each: name (text) and the number of its parent, or −1
3. number of poses. For each: a rotation as a quaternion (x, y, z, w) and a shift (x, y, z). In this pose alone the shift has the low byte first
4. number of matrices. For each 12 floating point numbers
5. number of meshes. For each: material (text), number of points, number of triangles, number of bones n, n bytes with bone numbers, a floating point number with the largest distance of a point from its bone. Then six counts: points in the source, points, indexes, mirrored points, doubled points, outline edges. After them come the lists: points (32 bytes each, as above, but with the high byte first throughout), indexes, the indexes with equal points joined, mirrored points, doubled points and edges as in the first part. The last number is the number of the surface

## Open questions and notes

- Game Extractor finds the points and faces in the same places and with the same byte order: low byte first for points in `.blwo`, high byte first in the second part of `.bmd5mesh`.
- The byte order given here is that of the PC. The code writes some numbers in the order of the machine, turned to low byte first.

## Sources

- Date: <https://en.wikipedia.org/wiki/Doom_3>
- [Doom 3 BFG Edition, `Model.cpp`](https://github.com/id-Software/DOOM-3-BFG/blob/8aef31523b2b259a28e1cfeb4b27481d4b40a289/neo/renderer/Model.cpp)
- [Doom 3 BFG Edition, `Model_md5.cpp`](https://github.com/id-Software/DOOM-3-BFG/blob/8aef31523b2b259a28e1cfeb4b27481d4b40a289/neo/renderer/Model_md5.cpp)
- [`DrawVert.h`](https://github.com/id-Software/DOOM-3-BFG/blob/8aef31523b2b259a28e1cfeb4b27481d4b40a289/neo/idlib/geometry/DrawVert.h)
- [`Model.h`](https://github.com/id-Software/DOOM-3-BFG/blob/8aef31523b2b259a28e1cfeb4b27481d4b40a289/neo/renderer/Model.h)
- [`File.cpp`](https://github.com/id-Software/DOOM-3-BFG/blob/8aef31523b2b259a28e1cfeb4b27481d4b40a289/neo/framework/File.cpp)
- [`Swap.h`](https://github.com/id-Software/DOOM-3-BFG/blob/8aef31523b2b259a28e1cfeb4b27481d4b40a289/neo/idlib/Swap.h)
- [Game Extractor, `Viewer_RESOURCES_BLWO_BRML.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RESOURCES_BLWO_BRML.java)
- [`Viewer_RESOURCES_BMD5MESH_BRML.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RESOURCES_BMD5MESH_BRML.java)
