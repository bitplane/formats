---
id: 3d-world-studio-mesh
name: "3D World Studio mesh (SMF)"
also_known_as: ["Leadwerks SMF"]
kinds: ["3D model or scene"]
extensions: ["smf"]
mime_types: []
platforms: ["Windows"]
developers: ["Leadwerks"]
first_released: "<=2010"
date_basis: "sourced limit: the reader [CSMFMeshFileLoader](https://github.com/codetiger/IrrNacl/blob/dd0bda2fb1c2ff46813fac5e11190dc87f83add7/CSMFMeshFileLoader.cpp), dated 2010"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "original software"]
---

# 3D World Studio mesh (SMF)

A simple mesh without movement, used by the level editor 3D World Studio.

## How to recognise it

There is no text mark. The file starts with a 16-bit version and one byte of flags; the files known to the [TrID list](https://mark0.net/soft-trid-deflist-s.html) (74) all start with `01 00 00`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Irrlicht](https://github.com/supertuxkart/stk-code/blob/edc2278e2a02d5de7706a350239f95182783fce0/lib/irrlicht/include/ISceneManager.h) (C++, open) | loads the mesh; the reader was first written by Joseph Ellis |
| [SCP-CB-Toolset](https://github.com/General-101/SCP-CB-Toolset/blob/4699fb2e02f28d890f5f21c8d6f009f35f484357/README.md) for Blender (Python, source on GitHub) | imports the file |

## Documentation

- [ISceneManager.h](https://github.com/supertuxkart/stk-code/blob/edc2278e2a02d5de7706a350239f95182783fce0/lib/irrlicht/include/ISceneManager.h) of Irrlicht: names the format and its program
- [CSMFMeshFileLoader.cpp](https://github.com/codetiger/IrrNacl/blob/dd0bda2fb1c2ff46813fac5e11190dc87f83add7/CSMFMeshFileLoader.cpp): the reader
- [process_smf.py](https://github.com/General-101/SCP-CB-Toolset/blob/4699fb2e02f28d890f5f21c8d6f009f35f484357/io_scene_cb/process_smf.py): a second reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [3D World Studio map (3DW)](../0-9/3d-world-studio-map.md): the maps of the same program
- [SMF (Simple Model Format of QSlim)](../s/simple-model-format-smf.md): another `.smf`

## Technical specification

After the version and the flags comes the number of parts (32 bits). Each part has:

1. place, turn and scale, three floating-point numbers each
2. the name of the texture group and of the texture, each ended by a zero
3. the number of points (16 bits), then all places, all normals and all places on the texture
4. the number of triangles (16 bits), then three 16-bit point numbers for each
5. the number of parts below it (32 bits), then those parts

## Open questions and notes

- The texture name has no ending. Irrlicht tries `.jpg`, `.png`, `.tga` and `.bmp`; the program's own `.stf` textures are not supported there.

## Sources

- [ISceneManager.h](https://github.com/supertuxkart/stk-code/blob/edc2278e2a02d5de7706a350239f95182783fce0/lib/irrlicht/include/ISceneManager.h)
- [CSMFMeshFileLoader.cpp](https://github.com/codetiger/IrrNacl/blob/dd0bda2fb1c2ff46813fac5e11190dc87f83add7/CSMFMeshFileLoader.cpp)
- [process_smf.py](https://github.com/General-101/SCP-CB-Toolset/blob/4699fb2e02f28d890f5f21c8d6f009f35f484357/io_scene_cb/process_smf.py)
