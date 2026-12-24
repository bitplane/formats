---
id: ares-n3-mesh
name: "N3 engine model (N3PMESH, N3CSKINS)"
also_known_as: ["Knight Online model", "Ares model"]
kinds: ["3D model or scene"]
extensions: ["n3pmesh", "n3cskins"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["developer", "samples", "original software", "date"]
---

# N3 engine model (N3PMESH, N3CSKINS)

Models of the N3 engine, on which the online game Knight Online runs and, from the look of its files, one called Ares: N3PMESH for objects, N3CSKINS for figures. Neither has a mark.

## How to recognise it

No mark. The file begins with the length of a text (4 bytes) and the text, the name of the mesh. The length may be 0.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows and converts the models with a plug-in for each kind |
| N3PMeshConverter | turns N3PMESH into OBJ, and OBJ into N3PMESH or N3CSKINS |
| OpenKO Blender | add-on for Blender that opens whole figures and objects |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-ins for Noesis: [`fmt_Ares_n3pmesh.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_Ares_n3pmesh.py), [`fmt_ares_n3cskins.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_ares_n3cskins.py)
- Description of the files of Knight Online, by the makers of an add-on for Blender: [`02-file-format-specs.md`](https://github.com/Open-KO/OpenKO-blender/blob/e47142e785f59529a894225471e328d9cd8b3ac4/docs/02-file-format-specs.md); its readers for [N3CSKINS](https://github.com/Open-KO/OpenKO-blender/blob/e47142e785f59529a894225471e328d9cd8b3ac4/openko_blender/formats/n3cpart.py) and [N3PMESH](https://github.com/Open-KO/OpenKO-blender/blob/e47142e785f59529a894225471e328d9cd8b3ac4/openko_blender/formats/n3pmesh.py)
- Converter in C++: [`Main.cpp`](https://github.com/srmeier/N3PMeshConverter/blob/de9bf2749e02defc94ed73f230b5fcfc5adb929f/N3PMeshConverter/Main.cpp)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

Other files of the engine refer to these: N3CPART (a part of a figure: material, texture, N3CSKINS), N3CPLUG (something held in the hand), N3SHAPE (an object made of several N3PMESH), N3JOINT (skeleton), N3ANIM (names and ranges of the animations) and N3CHR, which ties a figure together. The textures are DXT files of the engine's own kind, beginning with `NTF`. The [description for Blender](https://github.com/Open-KO/OpenKO-blender/blob/e47142e785f59529a894225471e328d9cd8b3ac4/docs/02-file-format-specs.md) covers them all.

## Technical specification

Numbers have the low byte first and 4 bytes, unless stated. Texts have their length in front, 4 bytes. Indices count from 0 and have 2 bytes, three for a triangle.

**N3PMESH** is a progressive mesh: it holds the finest form and the steps by which corner points are taken away when the object is far from the viewer.

| Size | Meaning |
|---|---|
| 4 + n | name of the mesh |
| 4 | number of steps (edges that are folded up) |
| 4 | number of index changes for all steps together |
| 4 | number of corner points, finest form |
| 4 | number of indices, finest form |
| 4 | number of corner points, coarsest form |
| 4 | number of indices, coarsest form |
| 32 each | corner points: position, normal (3 floating-point numbers each), texture coordinates (2) |
| 2 each | indices of the finest form |
| 24 each | steps: number of indices lost, of indices changed, of corner points lost; first entry in the list of changes; corner point to fold to; whether to fold (1 byte and 3 to fill up) |
| 4 each | list of index changes |
| 4 | number of distances |
| 8 each | distance from the viewer (floating point), number of corner points to use from there |

**N3CSKINS** holds the skin of a figure in four degrees of detail. The name of the file's object comes first; then, four times:

| Size | Meaning |
|---|---|
| 4 + n | name of the mesh |
| 4 | number of triangles |
| 4 | number of corner points |
| 4 | number of texture coordinates |
| 24 each | corner points: position, normal |
| 2 each | indices, three for a triangle |
| 8 each | texture coordinates |
| 2 each | which texture coordinates each corner of a triangle takes, three for a triangle |
| different | for each corner point: position (3 floating-point numbers); number of bones; 8 bytes without use (addresses in the memory of the program that wrote the file); with one bone its number (4 bytes), with more their numbers (4 bytes each) and then their weights (floating point) |

The y axis points up. Blender's add-on takes 1 − v for the second texture coordinate.

## Open questions and notes

- The two plug-ins for Noesis were written for the game Ares; the converter and the Blender add-on for Knight Online. The layouts agree. The plug-in for N3PMESH leaves the first two numbers unexplained and takes the last two for texture coordinates; the other two readers have the meaning given here.
- The plug-in for N3CSKINS doesn't use the second list of indices, so its textures are wrong. It takes the second text for the name of a material and reads only the first degree of detail.
- The converter writes no bones when it turns an object into a skin.
- The description that comes with the Blender add-on differs from the add-on's own program in three points of N3CSKINS: it puts the number of corner points before that of triangles, and it leaves out the name of each degree of detail and the 8 unused bytes. The program agrees with the converter and with the plug-in for Noesis, so its form is given here.
- Who made the engine, and which game exactly Ares is, is not known here.

## Sources

- [`fmt_Ares_n3pmesh.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_Ares_n3pmesh.py)
- [`fmt_ares_n3cskins.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_ares_n3cskins.py)
- [OpenKO Blender, `02-file-format-specs.md`](https://github.com/Open-KO/OpenKO-blender/blob/e47142e785f59529a894225471e328d9cd8b3ac4/docs/02-file-format-specs.md)
- [N3PMeshConverter, `Main.cpp`](https://github.com/srmeier/N3PMeshConverter/blob/de9bf2749e02defc94ed73f230b5fcfc5adb929f/N3PMeshConverter/Main.cpp)
- [OpenKO Blender, `n3cpart.py`](https://github.com/Open-KO/OpenKO-blender/blob/e47142e785f59529a894225471e328d9cd8b3ac4/openko_blender/formats/n3cpart.py)
- [OpenKO Blender, `n3pmesh.py`](https://github.com/Open-KO/OpenKO-blender/blob/e47142e785f59529a894225471e328d9cd8b3ac4/openko_blender/formats/n3pmesh.py)
- [OpenKO Blender, `binary_reader.py`](https://github.com/Open-KO/OpenKO-blender/blob/e47142e785f59529a894225471e328d9cd8b3ac4/openko_blender/utils/binary_reader.py)
