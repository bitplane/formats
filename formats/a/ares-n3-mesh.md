---
id: ares-n3-mesh
name: "N3 model (N3PMESH, N3CSKINS)"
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
needs: ["specification", "developer", "samples", "original software", "date"]
---

# N3 model (N3PMESH, N3CSKINS)

Models of an online game that the plug-ins for Noesis call Ares: N3PMESH for objects, N3CSKINS for figures. Knight Online has files of the same kinds. Neither has a mark.

## How to recognise it

No mark. The file begins with the length of a text (4 bytes) and the text, the name of the mesh. The length may be 0.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows and converts the models with a plug-in for each kind |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-ins for Noesis: [`fmt_Ares_n3pmesh.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_Ares_n3pmesh.py), [`fmt_ares_n3cskins.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_ares_n3cskins.py)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Numbers have the low byte first and 4 bytes, unless stated. Texts have their length in front, 4 bytes. Indices count from 0 and have 2 bytes, three for a triangle.

**N3PMESH**

| Size | Meaning |
|---|---|
| 4 + n | name of the mesh |
| 4, 4 | not known |
| 4 | number of corner points |
| 4 | number of indices |
| 4, 4 | two more numbers; the plug-in calls them the numbers of texture coordinates and of their indices, but doesn't use them |
| 32 each | corner points: position, normal (3 floating-point numbers each), texture coordinates (2) |
| 2 each | indices |

The plug-in stops here and reads nothing of what follows.

**N3CSKINS**

| Size | Meaning |
|---|---|
| 4 + n | name of the mesh |
| 4 + n | second name; the plug-in takes it for the material |
| 4 | number of triangles |
| 4 | number of corner points |
| 4 | number of texture coordinates |
| 24 each | corner points: position, normal |
| 2 each | indices, three for a triangle |
| 8 each | texture coordinates |
| 2 each | which texture coordinates each corner of a triangle takes, three for a triangle |

The plug-in doesn't read the weights of the bones, or anything else after this.

## Open questions and notes

- The plug-in for N3CSKINS doesn't use the second list of indices, so its textures are wrong.
- There are more readers for the files of Knight Online on GitHub. They follow the program code of the game itself and weren't used for this page. So the two unknown numbers and the rest of both files stay open here.
- Who made the engine, and which game exactly Ares is, is not known here.

## Sources

- [`fmt_Ares_n3pmesh.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_Ares_n3pmesh.py)
- [`fmt_ares_n3cskins.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_ares_n3cskins.py)
