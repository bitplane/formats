---
id: ares-n3-mesh
name: "N3 model (N3PMESH, N3CSKINS)"
also_known_as: ["Knight Online model", "Ares model"]
kinds: ["3D model or scene"]
extensions: ["n3pmesh", "n3cskins"]
mime_types: []
platforms: ["Windows"]
developers: ["Mgame", "Noahsystem"]
first_released: "<=2002"
date_basis: "sourced limit: the year of Knight Online"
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

# N3 model (N3PMESH, N3CSKINS)

Models of an online game that the plug-ins for Noesis call Ares: N3PMESH for objects, N3CSKINS for figures. Knight Online has files of the same kinds, and its models can be taken apart in full. Neither kind has a mark.

## How to recognise it

No mark. The file begins with the length of a text (4 bytes) and the text, the name of the mesh. The length may be 0.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [OpenKO-blender](https://github.com/Open-KO/OpenKO-blender/tree/e47142e785f59529a894225471e328d9cd8b3ac4) (Blender add-on) | reads both kinds and the other files of a Knight Online model: skeleton, movements, parts and textures |
| [N3PMeshConverter](https://github.com/srmeier/N3PMeshConverter/tree/de9bf2749e02defc94ed73f230b5fcfc5adb929f) (C++) | turns N3PMESH into other formats and back |
| Noesis | shows and converts the models with a plug-in for each kind |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Knight Online file format specifications](https://github.com/Open-KO/OpenKO-blender/blob/e47142e785f59529a894225471e328d9cd8b3ac4/docs/02-file-format-specs.md) of OpenKO-blender: N3PMESH, N3CSKINS, N3JOINT, N3ANIM, N3CPART, N3CPLUG, N3CHR, N3SHAPE and the textures
- The readers of the same add-on, which are right where the text differs from them: [`n3pmesh.py`](https://github.com/Open-KO/OpenKO-blender/blob/e47142e785f59529a894225471e328d9cd8b3ac4/openko_blender/formats/n3pmesh.py) and [`n3cpart.py`](https://github.com/Open-KO/OpenKO-blender/blob/e47142e785f59529a894225471e328d9cd8b3ac4/openko_blender/formats/n3cpart.py), which also reads N3CSKINS
- [`Main.cpp`](https://github.com/srmeier/N3PMeshConverter/blob/de9bf2749e02defc94ed73f230b5fcfc5adb929f/N3PMeshConverter/Main.cpp) of N3PMeshConverter: reads and writes N3PMESH
- Plug-ins for Noesis: [`fmt_Ares_n3pmesh.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_Ares_n3pmesh.py), [`fmt_ares_n3cskins.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_ares_n3cskins.py)

## Samples

The models are in the installed game, see below.

## Original software

- [Knight Online clients](https://archive.org/details/knightonline2003), builds 1268 to 1861 among others
- [Knight Online, build 1268](https://archive.org/details/knightonline20040810), 10 August 2004
- [Knight Online, version 2689](https://archive.org/details/knight-online-v2689), with patches

All are at the Internet Archive.

## Related formats

- [Knight Online FTN](../k/knight-online-ftn.md): the textures

## Technical specification

Numbers have the low byte first and 4 bytes, unless stated. Texts have their length in front, 4 bytes. Indices count from 0 and have 2 bytes, three for a triangle.

**N3PMESH**

| Size | Meaning |
|---|---|
| 4 + n | name of the mesh |
| 4 | number of steps that make the mesh simpler |
| 4 | number of changed indices in all these steps |
| 4 | number of corner points |
| 4 | number of indices |
| 4 | number of corner points in the simplest form |
| 4 | number of indices in the simplest form |
| 32 each | corner points: position, normal (3 floating-point numbers each), texture coordinates (2) |
| 2 each | indices |
| 24 each | steps: number of indices to lose, number of indices to change, number of corner points to lose, place of the first change in the next list, corner point to fall back to, and a mark that is 1 if the step should not be the last one |
| 4 each | which indices the steps change |
| 4 | number of distances |
| 8 each | distance (floating-point number) and number of corner points to use from there |

A program that wants only the best form can stop after the indices.

**N3CSKINS**

| Size | Meaning |
|---|---|
| 4 + n | name of the mesh |
| 4 + n | name of the first form |
| 4 | number of triangles |
| 4 | number of corner points |
| 4 | number of texture coordinates |
| 24 each | corner points: position, normal |
| 2 each | indices, three for a triangle |
| 8 each | texture coordinates |
| 2 each | which texture coordinates each corner of a triangle takes, three for a triangle |

Then for each corner point:

| Size | Meaning |
|---|---|
| 12 | position at rest |
| 4 | number of bones that move it |
| 8 | not used: two addresses left over from the memory of the program |
| 4 each | numbers of the bones |
| 4 each | their weights, floating-point numbers; left out if there is only one bone |

The file has four such forms one after another, for different distances, each beginning with its own name. A form can be empty.

## Open questions and notes

- The Noesis plug-ins read only the first part of each file. The one for N3CSKINS doesn't use the second list of indices, so its textures are wrong. They call the two numbers after the indices those of the texture coordinates, which the other two readers don't.
- The text of OpenKO-blender leaves out the names at the start and the two unused addresses. Its code has them, and is followed here.
- The makers given here are those of Knight Online. Which game exactly Ares is, is not known here. Game Extractor names Legend of Ares as a game with the same textures.

## Sources

- [Knight Online file format specifications](https://github.com/Open-KO/OpenKO-blender/blob/e47142e785f59529a894225471e328d9cd8b3ac4/docs/02-file-format-specs.md), [`n3pmesh.py`](https://github.com/Open-KO/OpenKO-blender/blob/e47142e785f59529a894225471e328d9cd8b3ac4/openko_blender/formats/n3pmesh.py), [`n3cpart.py`](https://github.com/Open-KO/OpenKO-blender/blob/e47142e785f59529a894225471e328d9cd8b3ac4/openko_blender/formats/n3cpart.py)
- [`Main.cpp`](https://github.com/srmeier/N3PMeshConverter/blob/de9bf2749e02defc94ed73f230b5fcfc5adb929f/N3PMeshConverter/Main.cpp) of N3PMeshConverter
- [`fmt_Ares_n3pmesh.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_Ares_n3pmesh.py)
- [`fmt_ares_n3cskins.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_ares_n3cskins.py)
- Date: [Wikipedia: Knight Online](https://en.wikipedia.org/wiki/Knight_Online), 15 July 2002 in Korea. Also the makers
