---
id: renderware-script-rwx
name: "RenderWare script (RWX)"
also_known_as: ["RenderWare object", "RWX"]
kinds: ["3D model or scene"]
extensions: ["rwx"]
mime_types: []
platforms: ["Windows", "DOS"]
developers: ["Criterion Software"]
first_released: "~1993"
date_basis: "estimate: RenderWare itself came out in 1993, and later versions of it dropped the format"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# RenderWare script (RWX)

A text file with a 3D object for the first versions of Criterion's RenderWare. It lists points and faces, and it also has commands: it can define a part once and place it many times. The online world Active Worlds uses the format for its objects, with commands of its own.

## How to recognise it

A text file with one command per line. `ModelBegin` stands near the top, then `ClumpBegin`, `Vertex` and `Triangle` or `Quad` lines, and `ModelEnd` at the end. Capital and small letters mean the same.

## Versions and variants

- The original commands of RenderWare.
- The additions of Active Worlds. Some are written after `#!`, so that other readers take them for a comment.

## What opens it

| Program | What it does |
|---|---|
| Active Worlds | reads |
| three.js loader of the Openworlds project | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Openworlds: [the commands, as Active Worlds uses them](https://github.com/Openworlds/openworlds-awimport/tree/64128e40df3f1c34ba5ee3ba2fe2899e61080944/docs/rwx)
- Openworlds: [loader for three.js](https://github.com/Openworlds/openworlds-threejs/blob/3f5976008cc0dc850edf2626e208be5d19f545ee/app/scripts/RWXLoader.js) and [its notes](https://github.com/Openworlds/openworlds-threejs/blob/3f5976008cc0dc850edf2626e208be5d19f545ee/app/scripts/RWXLoader.md) (free, open source)
- Just Solve: [RenderWare object](http://fileformats.archiveteam.org/wiki/RenderWare_object)

## Samples

- [dexvert samples: renderWare](https://sembiance.com/fileFormatSamples/poly/renderWare/)
- [Active Worlds Explorer 0.99](https://archive.org/details/activeworlds-explorer) has figures, by its file list, such as `avatars/bird.rwx` and `avatars/butch.rwx`

## Original software

- [RenderWare Demos](https://archive.org/details/renderwaredemos-1194) (Criterion Software, November 1994)
- [Active Worlds Explorer 0.99](https://archive.org/details/activeworlds-explorer) (Windows, 1996), a program that uses such files

## Related formats

- [Wavefront OBJ model and MTL material](../w/wavefront-obj.md): another text format with numbered points
- [RenderWare DFF](../r/renderware-dff.md): the binary models of the later engine, version 3

## Technical specification

A `#` starts a comment.

| Command | Meaning |
|---|---|
| `ModelBegin`, `ModelEnd` | frame round the whole object; may be missing |
| `ClumpBegin`, `ClumpEnd` | a part. Parts can stand inside parts. Each has its own point numbers. |
| `ProtoBegin name`, `ProtoEnd` | a part that is only stored |
| `ProtoInstance name` | puts a copy of the stored part here |
| `Vertex x y z [UV u v]` | a point; numbered from 1 within the part |
| `Triangle a b c` | a face. The order of the corners decides which side is seen. |
| `Quad a b c d` | a face with four corners |
| `Polygon n a b ...` | a face with n corners |
| `Color r g b` | colour of the faces that follow, each part from 0 to 1 |
| `Surface a d s` | strength of ambient, scattered and mirrored light; can also be set one by one with `Ambient`, `Diffuse`, `Specular` |
| `Opacity v` | 0 for invisible to 1 for solid |
| `Texture name` | the picture; `NULL` for none |
| `TextureModes` | `lit`, `foreshorten`, `filter` or `null` |
| `LightSampling` | `facet` or `vertex` |
| `GeometrySampling` | `solid`, `wireframe` or `pointcloud` |
| `TransformBegin`, `TransformEnd` | keep the current matrix and bring it back |
| `Transform` | 16 numbers of a new matrix; the shift is in the last four |
| `Identity`, `Translate`, `Rotate`, `Scale` | change the matrix. `Rotate` takes an axis and degrees. |
| `Tag n` | a number for a face or part, for example for joints |
| `Block`, `Cone`, `Cylinder`, `Disc`, `Hemisphere`, `Sphere` | ready-made shapes |

Settings such as colour hold until they are changed. `VertexExt`, `TriangleExt`, `QuadExt`, `PolygonExt` and `TextureExt` are longer forms with more values.

The y axis points up. In Active Worlds one unit is ten metres.

## Open questions and notes

- The document and the loader come from the same project and lean on the same description by Active Worlds, so they are not fully independent. Criterion's own manual wasn't found.
- According to the document, Active Worlds doesn't support some of RenderWare's commands, among them `Include`, `Hints` and `Trace`.
- Games of later years use binary RenderWare files (`.dff`, `.txd`), a different format.

## Sources

- [the commands, as Active Worlds uses them](https://github.com/Openworlds/openworlds-awimport/tree/64128e40df3f1c34ba5ee3ba2fe2899e61080944/docs/rwx)
- [loader for three.js](https://github.com/Openworlds/openworlds-threejs/blob/3f5976008cc0dc850edf2626e208be5d19f545ee/app/scripts/RWXLoader.js)
- [its notes](https://github.com/Openworlds/openworlds-threejs/blob/3f5976008cc0dc850edf2626e208be5d19f545ee/app/scripts/RWXLoader.md)
- [RenderWare object](http://fileformats.archiveteam.org/wiki/RenderWare_object)
