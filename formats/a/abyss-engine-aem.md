---
id: abyss-engine-aem
name: "Abyss Engine model"
also_known_as: ["AEM", "AE3", "AE3MESH"]
kinds: ["3D model or scene", "animation"]
extensions: ["aem", "ae3", "ae3mesh"]
mime_types: []
platforms: ["mobile phones", "iOS", "Android", "Windows"]
developers: ["Fishlabs"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "date"]
---

# Abyss Engine model

3D models of the games by Fishlabs, such as Galaxy on Fire. They hold triangles, texture coordinates, normals and movements.

## How to recognise it

The file starts with `AEMesh`, or with `V2AEMesh`, `V3AEMesh`, `V4AEMesh` or `V5AEMesh`, and a zero byte.

## Versions and variants

| Start | Note |
|---|---|
| `AEMesh` | one mesh, vertices as 16-bit whole numbers; an early kind also has triangle strips |
| `V2AEMesh` | one mesh |
| `V3AEMesh` | several meshes, each with a pivot point |
| `V4AEMesh`, `V5AEMesh` | several meshes, vertices as floats |

There is a rarer kind of the first version, and one more in Galaxy on Fire for BREW phones. The files `.ae3` and `.ae3mesh` are known only from the list of 3D Object Converter, which has had them since version 8.0 of April 2021.

## What opens it

| Program | What it does |
|---|---|
| AEMesh (open source) | plug-ins for Blender and Noesis that read it, and a pattern for ImHex |
| Abyss-Engine-Tools (open source) | plug-in for Blender 4.1 |
| 3D Object Converter (Windows, closed) | reads it, by its list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [AEMesh](https://github.com/BaalNetbek/AEMesh/tree/46d03117e6a3aeb977345e1a1603e23a5c2dc9b0), with a table of the structure for each version
- [Abyss-Engine-Tools](https://github.com/BaalNetbek/Abyss-Engine-Tools/tree/cc027741a7e4c121f87731f63bc81817aa903c13)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) and [its history](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

None recorded yet.

## Original software

- [Galaxy on Fire 2, version 1.0.4.9](https://archive.org/details/galaxy-on-fire-2-1.0.4.9), Android. It was not opened for this page.
- [Galaxy on Fire 2, version 1.0.8](https://archive.org/details/Galaxy_on_Fire_2__1.0.8_ios_3.0), iOS. It was not opened for this page.

## Related formats

- [Abyss Engine AEI](../a/abyss-engine-aei.md): the textures of the same games

## Technical specification

After the signature, by the table of AEMesh:

| Field | Type |
|---|---|
| flags | 1 byte |
| number of meshes | 16 bits, from version 3 on |

Then for every mesh:

| Field | Type |
|---|---|
| pivot point | 3 floats, from version 3 on |
| number of indices, indices | 16 bits each |
| number of vertices | 16 bits |
| vertices | 16-bit whole numbers or floats, by version |
| texture coordinates, normals | fixed-point whole numbers or floats, by version |
| bounding sphere | 4 floats, in the later versions |
| movements | in the later part of the mesh |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [AEMesh](https://github.com/BaalNetbek/AEMesh/tree/46d03117e6a3aeb977345e1a1603e23a5c2dc9b0)
- [Abyss-Engine-Tools](https://github.com/BaalNetbek/Abyss-Engine-Tools/tree/cc027741a7e4c121f87731f63bc81817aa903c13)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)
