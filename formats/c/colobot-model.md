---
id: colobot-model
name: "Colobot model (MOD, TXT)"
also_known_as: ["Colobot MOD"]
kinds: ["3D model or scene"]
extensions: ["mod", "txt"]
mime_types: []
platforms: ["Windows", "Linux"]
developers: ["Epsitec SA"]
first_released: "<=2001"
date_basis: "sourced limit: the game came out in 2001"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# Colobot model (MOD, TXT)

The models of the game Colobot, in which players write programs for robots. The binary MOD files are from the original game. The text form came with the later free version.

## How to recognise it

A MOD file has no mark. Its first number is 1, the second 0, 1 or 2, and bytes 12 to 51 are not used.

A text model starts with a line `version` and then gives the number of triangles or, in version 3, the crash spheres.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Colobot: Gold Edition | reads both and has a tool to convert them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Colobot: reader and writer of the binary models](https://github.com/colobot/colobot/blob/5c0fb16bb8caeba0e6bc27c700bc9119e1bcd03f/colobot-base/src/graphics/model/model_mod.cpp)
- [Colobot: reader and writer of the text models](https://github.com/colobot/colobot/blob/5c0fb16bb8caeba0e6bc27c700bc9119e1bcd03f/colobot-base/src/graphics/model/model_txt.cpp)
- [Wikipedia: Colobot](https://en.wikipedia.org/wiki/Colobot)

## Samples

None recorded yet.

## Original software

- [Colobot: Gold Edition](https://colobot.info/)

## Related formats

None known.

## Technical specification

**Binary.** Numbers are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | revision |
| 4 | 4 | version |
| 8 | 4 | number of triangles |
| 12 | 40 | not used |

A triangle is:

- 1 byte: in use
- 1 byte: selected in the editor
- 2 bytes not used
- three corners: position (3 floats), normal (3 floats), texture position (2 floats) and, from version 1.2 on, a second texture position (2 floats)
- material, 17 floats: diffuse, ambient, specular and emitted colour with four parts each, then the power
- file name of the texture, 20 bytes
- two floats: the least and greatest distance at which the triangle is drawn
- version 1.1: a 32-bit state and 8 bytes not used
- later versions: a 32-bit state, a 16-bit number of a second texture and 6 bytes not used

The pairs of distances stand for levels of detail: 0 to 100 high, 100 to 200 medium, 200 to 1,000,000 low, 0 to 1,000,000 always. Second texture number 1 means that the game chooses the picture; another number N stands for a file `dirtyN.png` with two digits.

**Text.** Each line has a word and its values.

| Version | Contents |
|---|---|
| 1 and 2 | `version`, `total_triangles`, then for each triangle `p1`, `p2`, `p3`, `mat`, `tex1`, `tex2`, `var_tex2`, in version 1 `lod_level`, and `state` |
| 3 | `version`, a head with crash spheres, shadow spot and camera sphere, `total_meshes`, then for each mesh `mesh`, `position`, `rotation`, `scale`, `parent`, `total_triangles` and the triangles |

A corner is written as `c x y z n x y z t1 u v t2 u v`. A material has `dif`, `amb` and `spc` with four numbers each. In version 3 a triangle also says how it is transparent, which moving part it belongs to and whether both sides show.

## Open questions and notes

The same code reads and writes both forms. No reader from outside the project was searched for.

## Sources

- [Colobot: reader and writer of the binary models](https://github.com/colobot/colobot/blob/5c0fb16bb8caeba0e6bc27c700bc9119e1bcd03f/colobot-base/src/graphics/model/model_mod.cpp)
- [Colobot: reader and writer of the text models](https://github.com/colobot/colobot/blob/5c0fb16bb8caeba0e6bc27c700bc9119e1bcd03f/colobot-base/src/graphics/model/model_txt.cpp)
- [Wikipedia: Colobot](https://en.wikipedia.org/wiki/Colobot)
