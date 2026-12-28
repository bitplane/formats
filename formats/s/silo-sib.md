---
id: silo-sib
name: "Silo model (SIB)"
also_known_as: ["Silo scene", "Silo Binary"]
kinds: ["3D model or scene"]
extensions: ["sib", "sia"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Nevercenter"]
first_released: "<=2007"
date_basis: "sourced limit: release of Silo 2; the first version is older"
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

# Silo model (SIB)

The files of Silo, a polygon and subdivision modeller. A SIB file is binary and holds the control meshes, the copies of them that are placed in the scene, the materials and the lights. The maker has not published the layout; what follows was worked out by the author of the reader in Assimp.

## How to recognise it

- No signature is known. The file is a run of blocks, each with a four-letter tag and a size. The tag `HEAD` with a version of 1 or 2 marks a SIB file.

## Versions and variants

| Ending | Form |
|---|---|
| `.sib` | binary, described here |
| `.sia` | text; no description was found |

## What opens it

| Program | What it does |
|---|---|
| Assimp | imports meshes, copies, materials and lights of `.sib`; it does not smooth the meshes by subdivision |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Reader in Assimp by Richard Mitton: [SIBImporter.cpp](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/SIB/SIBImporter.cpp)

## Samples

None recorded yet.

## Original software

- [Silo 2027.0](https://nevercenter.com/silo/download/), Windows and macOS, by Nevercenter: a free trial for seven days; the page also leads to older versions
- Silo 2.2 for [Windows](http://web.archive.org/web/20101126125501/http://nevercenter.com/silo/download/download_file/files/Install_Silo_2_2_win.zip) and [Mac](http://web.archive.org/web/20101126115952/http://nevercenter.com/silo/download/download_file/files/Install_Silo_2_2_mac.zip), saved in 2010
- Silo 2.1.1 for [Windows](http://web.archive.org/web/20100927050031/http://nevercenter.com/silo/download/download_file/files/Silo_2_1_1_win_install.zip) and [Mac](http://web.archive.org/web/20100926232415/http://nevercenter.com/silo/download/download_file/files/Silo_2_1_1_mac_install.zip), saved in 2010

## Related formats

None known.

## Technical specification

All numbers are little-endian. A block is a tag of four letters in reading order, a 32-bit size that does not count these eight bytes, and the data. Blocks lie inside other blocks.

| Outer block | Holds |
|---|---|
| `HEAD` | 32-bit version, 1 or 2 |
| `SHAP` | one mesh |
| `INST` | one copy of a mesh placed in the scene |
| `MATR` | one material |
| `LGHT` | one light |
| `GRPS`, `TEXP` | groups, and something about textures; not read by Assimp |

**Mesh (`SHAP`)**

| Block | Holds |
|---|---|
| `VRTS` | three floats for each vertex, in the coordinates of the scene |
| `FACS` | for each face a 32-bit count of corners and the vertex numbers, from 0 |
| `FTVS` | for each entry a face number, a count of corners, and two floats of texture position for each corner |
| `FAMA` | pairs of face number and material number; the material holds from this face on. FF FF FF FF stands for no material of its own |
| `EDGS` | pairs of vertex numbers, one pair for each edge |
| `ECRS` | numbers of the edges that stay sharp |
| `AXIS` | twelve floats: position, x axis, y axis, z axis of the object |
| `SNAM` | name in UTF-16 |
| `MIRP`, `IMRP`, `DINF`, `PINF`, `VMIR`, `FMIR`, `TXSM`, `FAHS` | mirror planes, display settings and others; not read by Assimp |

Assimp turns the vertices back with the inverse of `AXIS`, as each copy brings an axis block of its own.

**Copy (`INST`):** `INSI` has the number of the mesh, `AXIS` the place, `SMTX` sixteen floats of a scale matrix, column by column, and `SNAM` the name.

**Material (`MATR`):** four colours (diffuse, ambient, specular, emissive), each three floats and four unused bytes; the shininess, 32 bits; the size of the name in bytes and the name in UTF-16; the same for the name of the texture file.

**Light (`LGHT`):** `SNAM` is the name. `LNFO` has a 32-bit type, position and direction (three floats each), the diffuse, ambient and specular colour, and six floats: exponent and angle of the spot, and the constant, linear and quadratic loss with distance.

## Open questions and notes

- Assimp reads the shininess as a whole number.
- No second reader was found in a search of GitHub.

## Sources

- Date: <https://en.wikipedia.org/wiki/Silo_%28software%29>
- [SIBImporter.cpp](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/SIB/SIBImporter.cpp)
