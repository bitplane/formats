---
id: storm3d-sod
name: "Storm3D object"
also_known_as: ["Storm3D Object Definition", "SOD"]
kinds: ["3D model or scene", "animation"]
extensions: ["sod"]
mime_types: []
platforms: ["Windows"]
developers: ["Mad Doc Software", "Activision"]
first_released: "<=2000"
date_basis: "sourced limit: the description of version 1.8 by Activision"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["date"]
---

# Storm3D object

3D models of the games Star Trek: Armada and its successor. The maker has published a full description.

## How to recognise it

The file starts with the text `Storm3D_SW`, without a length or a zero byte. The version follows as a 32-bit float.

## Versions and variants

The description is for version 1.8.

## What opens it

| Program | What it does |
|---|---|
| 3D Object Converter (Windows, closed) | reads it, by its list |

## Documentation

- [Storm3D Object Definition (SOD) file format 1.8](http://armadafiles.com/files/armada-2/official-releases/other/storm3d-object-definition-sod-file-format-18/details), by Steve Williams of Activision
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)

## Samples

- glepore70/pronom-research: [tscout.sod](https://github.com/glepore70/pronom-research/blob/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/s/sod/tscout.sod) (2,255 bytes), [tdest.sod](https://github.com/glepore70/pronom-research/blob/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/s/sod/tdest.sod) (3,071 bytes), [tyard.sod](https://github.com/glepore70/pronom-research/blob/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/s/sod/tyard.sod) (6,303 bytes) and 14 more in [the folder](https://github.com/glepore70/pronom-research/tree/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/s/sod)

## Original software

- [Star Trek: Armada, demo](https://archive.org/details/StarTrekArmadaDemo), Windows, 2000
- [Star Trek: Armada II, demo](https://archive.org/details/StarTrekArmadaIIDEMO), Windows, 2001

## Related formats

None known.

## Technical specification

A text has its length in front as 16 bits, and that length counts the zero byte at the end. After the version come four blocks, each with its number of entries first:

| Block | Content of an entry |
|---|---|
| lighting materials | name, ambient, diffuse and specular colour, strength of the shine, lighting model (0 constant, 1 Lambert, 2 Phong) |
| nodes | kind, name, parent, matrix of 3 by 4, data of the kind |
| animation channels | node, number of key frames, length, matrices |
| animation references | a picture animation of another kind |

| Kind of node | Meaning |
|---|---|
| 0 | empty |
| 1 | mesh |
| 3 | sprite |
| 11 | group for levels of detail |
| 12 | emitter |

A mesh names its texture and gives vertices, texture coordinates and groups of triangles, each group with its material.

## Open questions and notes

None recorded yet.

## Sources

- [Storm3D Object Definition (SOD) file format 1.8](http://armadafiles.com/files/armada-2/official-releases/other/storm3d-object-definition-sod-file-format-18/details)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
