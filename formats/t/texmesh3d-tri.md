---
id: texmesh3d-tri
name: "TexMesh3D textured mesh"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["tri"]
mime_types: []
platforms: ["Windows", "Linux"]
developers: ["Carlos Hernández"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "date", "reverse engineering"]
---

# TexMesh3D textured mesh

Triangle meshes with a texture, made from photographs, for the viewer TexMesh3D.

## How to recognise it

By the ending `.tri`, which many other formats share. No signature was found.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| TexMesh3D | the viewer; also saves the view as PNG or EPS |
| 3D Object Converter (Windows, closed) | reads it, by its list |

## Documentation

- [User guide of TexMesh3D](https://www.carlos-hernandez.org/files/texmesh3d_user_guide.pdf). It says nothing about the inside of the file
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)

## Samples

None recorded yet.

## Original software

The author still offers it on [his page](https://www.carlos-hernandez.org/software.html), with older versions.

- [TexMesh3D 2.1.3](https://www.carlos-hernandez.org/files/texmesh3d_2.1.3_win32.zip) (Windows)
- [TexMesh3D 2.1.0-1](https://www.carlos-hernandez.org/files/texmesh3d_2.1.0-1_i386.gz) (Linux)

None of them was opened for this page.

## Related formats

- [TRI (Paul Bourke)](../t/tri-paul-bourke.md), [MedAlyVis mesh](../m/medalyvis-tri.md): other files with the ending `.tri`

## Technical specification

Nothing is known about the bytes. The viewer looks for the photographs in a folder `seq` and for the outlines in a folder `sil`, both next to the folder of the mesh.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [User guide of TexMesh3D](https://www.carlos-hernandez.org/files/texmesh3d_user_guide.pdf)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [Software of Carlos Hernández](https://www.carlos-hernandez.org/software.html)
