---
id: supercell-scw
name: "Supercell model (SCW)"
also_known_as: ["SC3D"]
kinds: ["3D model or scene"]
extensions: ["scw"]
mime_types: []
platforms: ["iOS", "Android"]
developers: ["Supercell"]
first_released: "<=2018"
date_basis: "sourced limit: the date of the files in a version of Brawl Stars"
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

# Supercell model (SCW)

Models, materials, cameras and movement for the mobile games of the Finnish company Supercell. A file with the model and files with single movements usually go together.

## How to recognise it

The first four bytes are `SC3D`. A block named `HEAD` follows, and the last block is `WEND`.

## Versions and variants

The header has a version number; 0, 1 and 2 are known. Files of versions 0 and 1 have a matrix in the geometry block, which is not used. Some files of version 0 store the weights in one byte instead of two. Version 2 adds a byte to the header and a text to the material.

The maker also uses its own kind of glTF files; the Blender add-on named below reads both.

## What opens it

| Program | What it does |
|---|---|
| conv3d | converts to and from other formats |
| glTF Supercell IO | add-on for Blender |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Reader and writer in Go: [models/scw/reader.go](https://github.com/PeterHackz/conv3d/blob/585257c2b21db21224b694af8c45c12ca3116565/models/scw/reader.go), [header.go](https://github.com/PeterHackz/conv3d/blob/585257c2b21db21224b694af8c45c12ca3116565/models/scw/header.go), [geometry.go](https://github.com/PeterHackz/conv3d/blob/585257c2b21db21224b694af8c45c12ca3116565/models/scw/geometry.go), [material.go](https://github.com/PeterHackz/conv3d/blob/585257c2b21db21224b694af8c45c12ca3116565/models/scw/material.go), [camera.go](https://github.com/PeterHackz/conv3d/blob/585257c2b21db21224b694af8c45c12ca3116565/models/scw/camera.go), [node.go](https://github.com/PeterHackz/conv3d/blob/585257c2b21db21224b694af8c45c12ca3116565/models/scw/node.go)
- Template for a hex editor, made by someone else: [SCW.bt](https://github.com/danila-schelkov/010-Editor-Templates/blob/79659fb065d6544de29c0b28bdbe75b3a9764e2b/SCW.bt)
- Blender add-on: [importer/scw](https://github.com/Daniil-SV/gltf-Supercell-IO/blob/b72900106865d0dd3b9f55f1cdd3d7cd9e0106c4/gltf_supercell_io/importer/scw/__init__.py)

## Samples

- [Brawl Stars 12.197](https://archive.org/details/Brawl_Stars_12.197_ios_8.0), 266 files in `Payload/Brawl Stars.app/res/sc3d/`, such as `ball_geo.scw` (13,378 bytes) and `barkeep_attack1.scw` (2,608 bytes)

## Original software

- [Brawl Stars 12.197](https://archive.org/details/Brawl_Stars_12.197_ios_8.0), iOS, 2018

## Related formats

None known.

## Technical specification

Numbers have the high byte first. A text has its length in 2 bytes and then its characters.

After `SC3D` the file is a row of blocks:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | length of the data, n |
| 4 | 4 | name of the block |
| 8 | n | data |
|  | 4 | CRC-32 of name and data |

**HEAD:** version, frames per second, first frame, last frame (2 bytes each), the name of a file with the materials (text) and, from version 2, 1 byte that is not understood.

**MATE,** one for each material: name, shader file (texts), blending (1 byte), the colours ambient, diffuse and specular, two texture names (stencil and normal map), the colours "colorize" and emission, the name of the opacity texture, opacity and one more number (floating point), names of the light maps for diffuse and specular light, from version 2 one more text, and 4 bytes with settings for the shader. If bit 8000 hex is set in these, four floating-point numbers follow. Each colour has a byte in front: with 1 the name of a texture follows, otherwise 4 bytes of colour.

**CAME:** name and five floating-point numbers: two angles of view, width to height, nearest and farthest distance. The readers aren't sure about one of the angles.

**GEOM:** name, group (texts), up to version 1 a matrix of 16 numbers, and then:

- number of lists (1 byte). Each has a name such as POSITION or NORMAL (text), two index bytes, the numbers per point (1 byte), a scale (floating point), the number of points (4 bytes) and the values, 2 bytes each with sign, to be multiplied by the scale
- 1 byte that says whether a matrix of 16 numbers follows, the position of the model when it was tied to its bones
- number of joints (1 byte), each with its name and an inverse matrix, row by row
- number of points with weights (4 bytes), each with 4 bytes joint numbers and four weights of 2 bytes
- number of groups of triangles (1 byte), each with the name of a material, the number of triangles (4 bytes), the numbers per corner (1 byte), the size of a number (1 byte) and the numbers. Every corner has its own number for each list

**NODE:** the number of nodes (2 bytes). Each has its name and the name of its parent, a list of what hangs on it (`GEOM`, `CONT` for a mesh with bones, `CAME`, `LIGH`), with the materials to use, and its movement: the number of frames (2 bytes), a byte with bits, and for each frame its number and the parts that change:

| Bit | Part |
|---|---|
| 0 | rotation as a quaternion x, y, z, w, 2 bytes each, to be multiplied by 0.000030758 |
| 1, 2, 3 | position x, y, z, floating point |
| 4, 5, 6 | size x, y, z, floating point |

The first frame always has all parts. Parts without a bit keep the value of the first frame.

## Open questions and notes

- The readers disagree on the order of the bytes of a colour: red, green, blue, opacity in conv3d, opacity first in the template.
- conv3d also takes numbers of 4 bytes in the list of triangles; the template knows 1 and 2 only.

## Sources

- [models/scw/reader.go](https://github.com/PeterHackz/conv3d/blob/585257c2b21db21224b694af8c45c12ca3116565/models/scw/reader.go)
- [header.go](https://github.com/PeterHackz/conv3d/blob/585257c2b21db21224b694af8c45c12ca3116565/models/scw/header.go)
- [geometry.go](https://github.com/PeterHackz/conv3d/blob/585257c2b21db21224b694af8c45c12ca3116565/models/scw/geometry.go)
- [material.go](https://github.com/PeterHackz/conv3d/blob/585257c2b21db21224b694af8c45c12ca3116565/models/scw/material.go)
- [camera.go](https://github.com/PeterHackz/conv3d/blob/585257c2b21db21224b694af8c45c12ca3116565/models/scw/camera.go)
- [node.go](https://github.com/PeterHackz/conv3d/blob/585257c2b21db21224b694af8c45c12ca3116565/models/scw/node.go)
- [SCW.bt](https://github.com/danila-schelkov/010-Editor-Templates/blob/79659fb065d6544de29c0b28bdbe75b3a9764e2b/SCW.bt)
- [importer/scw](https://github.com/Daniil-SV/gltf-Supercell-IO/blob/b72900106865d0dd3b9f55f1cdd3d7cd9e0106c4/gltf_supercell_io/importer/scw/__init__.py)
- Date: `ball_geo.scw` of 4 October 2018 in [Brawl Stars 12.197](https://archive.org/details/Brawl_Stars_12.197_ios_8.0)
