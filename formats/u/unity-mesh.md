---
id: unity-mesh
name: "Unity mesh"
also_known_as: ["Mesh asset"]
kinds: ["3D model or scene"]
extensions: ["assets", "unity3d"]
mime_types: []
platforms: ["Windows", "macOS", "Linux", "Android", "iOS"]
developers: ["Unity Technologies"]
first_released: "<=2005"
date_basis: "sourced limit: the first version of Unity"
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

# Unity mesh

An object of the class `Mesh` in the asset files of games made with the Unity engine. It is not a file of its own: the asset files hold objects of many classes, among them textures ([Unity Texture2D](../u/unity-texture2d.md)) and sounds. The ending varies, and many asset files have none.

## How to recognise it

The class of an object stands in the table of the asset file. The mesh data themselves have no mark.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| UnityPy | library in Python that reads the meshes and exports them as [Wavefront OBJ model and MTL material](../w/wavefront-obj.md) |
| Game Extractor | shows meshes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- UnityPy, how the data are unpacked: [MeshHelper.py](https://github.com/K0lb3/UnityPy/blob/5ede011be3a9e2613085690995ff529ff2a96e9f/UnityPy/helpers/MeshHelper.py)
- Packed bit vectors: [PackedBitVector.py](https://github.com/K0lb3/UnityPy/blob/5ede011be3a9e2613085690995ff529ff2a96e9f/UnityPy/helpers/PackedBitVector.py)
- Export to OBJ: [MeshExporter.py](https://github.com/K0lb3/UnityPy/blob/5ede011be3a9e2613085690995ff529ff2a96e9f/UnityPy/export/MeshExporter.py)
- Game Extractor: [Viewer_Unity3D_MESH.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_Unity3D_MESH.java)

## Samples

- Test files of UnityPy: [`xinzexi_2_n_tex`](https://github.com/K0lb3/UnityPy/blob/5ede011be3a9e2613085690995ff529ff2a96e9f/tests/samples/xinzexi_2_n_tex) is a Unity file with a mesh, and [`xinzexi_2_n_tex_mesh`](https://github.com/K0lb3/UnityPy/blob/5ede011be3a9e2613085690995ff529ff2a96e9f/tests/samples/xinzexi_2_n_tex_mesh) is that mesh as the program should write it out

## Original software

- [Unity engine collection](https://archive.org/details/unity-engine-collection): installers of the Unity editor
- [Unity 2019.4.1f1](https://archive.org/details/unity-setup-64), Windows, the installer of the editor (1,569,790,152 bytes)

## Related formats

None known.

## Technical specification

The fields of the class changed with nearly every version of the engine. The parts below are common to them.

**Corner points.** A mesh has a number of corner points and a list of channels, one for each kind of value. A channel gives the stream it lies in, the offset within a corner point, the kind of number and how many numbers there are. The streams follow one another in one block, each starting at a multiple of 16 bytes. The block can also lie in a separate resource file; the mesh then gives name, position and length.

| Channel | Before 2018 | From 2018 |
|---|---|---|
| 0 | position | position |
| 1 | normal | normal |
| 2 | colour | tangent |
| 3 | first texture coordinates | colour |
| 4 | second texture coordinates | first texture coordinates |
| 5 | tangent, or from version 5 third texture coordinates | second texture coordinates |
| 6 | fourth texture coordinates | third texture coordinates |
| 7 | tangent | fourth texture coordinates |
| 8 to 11 | not used | further texture coordinates |
| 12 | not used | weights of the bones |
| 13 | not used | indices of the bones |

The kinds of number are floating point, half precision, and whole numbers of 1, 2 or 4 bytes that can stand for values from 0 to 1 or −1 to 1. Their codes differ between versions before 2017, 2017 to 2018, and from 2019.

**Indices** have 2 bytes, or 4 in larger meshes of newer versions. A sub-mesh gives its first byte in the list, the number of indices, the way they form faces (triangles, a strip, four-cornered faces and so on), and a number to be added to each index.

**Compressed mesh.** Instead, a mesh can hold packed lists of bits. Each list has the number of values, the range, the lowest value and the bits per value. A value is its number, taken from the low bits first, times the range, divided by the highest number that fits, plus the lowest value. Of a normal only x and y are stored, with a list of signs; z follows from the length 1.

## Open questions and notes

- UnityPy turns the sign of x around for the OBJ file and reverses the order of the corners.
- The page doesn't describe the asset file around the mesh.

## Sources

- [MeshHelper.py](https://github.com/K0lb3/UnityPy/blob/5ede011be3a9e2613085690995ff529ff2a96e9f/UnityPy/helpers/MeshHelper.py)
- [PackedBitVector.py](https://github.com/K0lb3/UnityPy/blob/5ede011be3a9e2613085690995ff529ff2a96e9f/UnityPy/helpers/PackedBitVector.py)
- [MeshExporter.py](https://github.com/K0lb3/UnityPy/blob/5ede011be3a9e2613085690995ff529ff2a96e9f/UnityPy/export/MeshExporter.py)
- [Viewer_Unity3D_MESH.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_Unity3D_MESH.java)
- Date: <https://en.wikipedia.org/wiki/Unity_%28game_engine%29>
