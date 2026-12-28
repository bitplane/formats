---
id: xgl
name: "XGL model"
also_known_as: ["ZGL"]
kinds: ["3D model or scene"]
extensions: ["xgl", "zgl"]
mime_types: []
platforms: []
developers: ["RealityWave"]
first_released: "<=1999"
date_basis: "sourced limit: the list of changes in the specification begins on 11 October 1999"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# XGL model

A 3D model as XML. A file with the ending `.zgl` is the same thing in packed form. The name has nothing to do with the display server Xgl for Linux.

## How to recognise it

XML with a root element `WORLD`. The packed form starts with two bytes in front of deflate data. Assimp skips them without a test.

## Versions and variants

The specification has a list of changes from 11 October 1999 to 20 April 2001. Textures came in November 1999, `INCLUDE` in March 2000 and `INCLUDESTATIC` in April 2001.

## What opens it

| Program | What it does |
|---|---|
| Assimp | reads both forms |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [XGL File Format Specification](https://web.archive.org/web/20010517014428/http://www.xglspec.org:80/XGLHowTo.htm): with changes up to 20 April 2001, saved from xglspec.org
- [The same as a Word document](https://web.archive.org/web/20010604040622/http://www.xglspec.org:80/XGLHowTo.doc)
- [XGL's own site](https://web.archive.org/web/20010517014428/http://www.xglspec.org:80/): as it was in May 2001
- [Assimp: the reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/XGL/XGLLoader.cpp)

The specification doesn't mention the packed form `.zgl`. What this page says about it comes from Assimp's code.

## Samples

The three examples of the format's own site:

- [Two green cubes](https://web.archive.org/web/20001026060250/http://www.xglspec.org:80/xgl/greencubes.xgl)
- [A bee](https://web.archive.org/web/20010517014428/http://www.xglspec.org:80/xgl/bee.xgl)
- [A legoman](https://web.archive.org/web/20010517014428/http://www.xglspec.org:80/xgl/legoman.xgl)

## Original software

- [3DSToXGL](https://web.archive.org/web/20010603224749/http://www.xglspec.org:80/3DSToXGL.zip): saved in June 2001, for Windows, from the format's own site; a program for the command line that turns 3DS models into XGL

It was not opened for this page. A free "XGL Export Kit" is mentioned in a book of 2003, but no copy of it was found.

## Related formats

None known.

## Technical specification

| Element | Contents |
|---|---|
| `WORLD` | the scene: `LIGHTING`, then objects and meshes |
| `LIGHTING` | `DIRECTIONALLIGHT` (with `DIRECTION`, `DIFFUSE` and `SPECULAR`), `AMBIENT`, `SPHEREMAP` |
| `OBJECT` | a part: `TRANSFORM`, `MESH` or `MESHREF`, and further objects |
| `TRANSFORM` | `FORWARD`, `UP`, `POSITION` and `SCALE` |
| `MESH` | materials, points, normals, texture coordinates and faces |
| `MAT` | a material: `AMB`, `DIFF`, `SPEC`, `EMISS`, `ALPHA`, `SHINE` |

The specification also has these:

| Element | Contents |
|---|---|
| `BACKGROUND` | the background, with its colour in `BACKCOLOR`; `WORLD` must have one |
| `OBJECTREF` | the `ID` of an object that is used again |
| `INCLUDE`, `INCLUDESTATIC` | another XGL file, named in `REF`; `REFTYPE` says how to read the name, for example `FILE` |
| `PATCH` | a group of faces in a mesh, with a `PATCHID` |
| `SURFACE` | the faces of the mesh are visible from both sides |
| `S` | the number of a shade group of a face |
| `TEXTURE` | a picture, how it is mixed with the face (`REPLACE`, `MODULATE` or `DECAL`) and what happens outside it (`REPEAT` or `CLAMP`) |
| `TEXTURERGB`, `TEXTURERGBA` | the pixels as hexadecimal digits, 6 or 8 for each pixel, with the attributes `Width` and `Height` |

Upper and lower case mean the same in the names of the elements, and white space is ignored. Names that begin with `EXT` are free for a program's own data.

Three numbers of a point or a colour are separated by commas. Colours run from 0 to 1.

**In a mesh** `P` is a point, `N` a normal and `TC` texture coordinates, each with an attribute `ID`. `F` is a triangle with the corners `FV1`, `FV2` and `FV3`. `L` is a line with `LV1` and `LV2`. A corner has `PREF`, `NREF` and `TCREF` with the `ID` of its point, normal and texture coordinates, or a `P`, `N` or `TC` of its own. Each face has a `MAT` or a `MATREF` with the `ID` of a material.

**Transform.** The third axis is the direction that is at right angles to `FORWARD` and `UP`. The matrix has `UP` as its y axis and `FORWARD` as its z axis, all times `SCALE`.

## Open questions and notes

Assimp ignores the ambient light, the sphere map and `OBJECTREF`. It says that it isn't sure what the two bytes at the start of a packed file are.

The maker comes from the properties of the saved specification, which name the company RealityWave Inc. Personal Computer World of March 2000 writes that RealityWave's models are "stored in the 'XGL' file format".

## Sources

- [Assimp: the reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/XGL/XGLLoader.cpp)
- Specification, maker and date: [XGL File Format Specification](https://web.archive.org/web/20010517014428/http://www.xglspec.org:80/XGLHowTo.htm)
- RealityWave: [Personal Computer World, March 2000](https://archive.org/details/PersonalComputerWorldMagazine), found by the full-text search
- XGL Export Kit: [Guide to graphics software tools, 2003](https://archive.org/details/guidetographicss0000chen), found by the full-text search
