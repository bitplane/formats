---
id: diablo-iii-app
name: "Diablo III appearance (APP)"
also_known_as: ["Diablo 3 model"]
kinds: ["3D model or scene"]
extensions: ["app"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Blizzard Entertainment"]
first_released: "<=2012"
date_basis: "sourced limit: the year of the game"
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

# Diablo III appearance (APP)

Models of Diablo III. An "appearance" holds the meshes with their skeleton, collision shapes, points for attaching things and the names of the materials.

## How to recognise it

No identifying bytes are described by the two sources. Files of this game begin with 16 bytes that are common to its data files.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | a plug-in shows the meshes with their bones; it stands in a folder of unfinished work |
| Cain's Archive | editor for the game's data files whose source holds the structures of the format |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Cain's Archive, structures of an appearance: [`AppearanceDefinitions.h`](https://github.com/Orabig/cainsarchive/blob/e8c511fafb483a3d50ff8a0f70a2488ad60afcb0/editor/src/AppearanceDefinitions.h)
- Plug-in for Noesis: [`fmt_d3_app.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/demonsangel/Not%20Finished%20Or%20Tested/fmt_d3_app.py)

## Samples

None recorded yet.

## Original software

- [Diablo III](https://archive.org/details/diablo-iii-germany), the German edition of May 2012
- [Diablo III](https://archive.org/details/Nova_Diablo3USA), the American disc
- [Diablo III client 1.0.8.16603](https://archive.org/details/diablo-iii-1-0-8-16603), May 2013

## Related formats

None known.

## Technical specification

Low byte first; whole numbers and floats have 4 bytes. **Every place in the file is counted from byte 16.**

The head begins with nine numbers, among them the kind of the file, its own number and flags. Then follow, in this order:

| Part | Form |
|---|---|
| bones | number, place, size |
| look | 2 numbers, a number, name of 64 bytes, 4 angles, speed of turning, a float |
| pulsing bones | number, 2 numbers, place, size |
| first set of meshes | number, place, size, 3 numbers |
| second set of meshes | the same |
| sphere around the model | centre (3 floats), radius |
| collision shapes | number, place, size, 3 numbers |
| points for attaching | number, place, size, 3 numbers |
| position | 3 floats, a number |
| tree for searching (octree) | its limits and numbers, then places and sizes of its three lists |
| box around the model | 6 floats |

After these come limits for loops of bones, the ragdoll, four names of 256 bytes from the maker's own tools, the names of the materials and fixed lights.

A bone:

| Size | Meaning |
|---|---|
| 64 | name |
| 4 | parent, -1 for none |
| 24 | box, 6 floats |
| 16 | sphere, 4 floats |
| 96 | three transforms, each a quaternion (4 floats), a position (3 floats) and a scale (float) |
| 12 | collision shapes: number, place, size |
| 12 | a number, then place and size of its limits |
| 4 | not known |
| 4 | number of a particle system, by a guess of Cain's Archive |

A mesh:

| Size | Meaning |
|---|---|
| 4 | not known |
| 12 | corners: number, place, size |
| 4 | not known |
| 8 | weights: place, size |
| 4 | not known |
| 12 | corner numbers: number, place, size |
| 4 | not known |
| 8 | cloth: place, size |
| 4 | not known |
| 4 | number of the surface |
| 8 | not known, the second one a float |
| 128 | name of the object |
| 128 | name of the mesh |
| 24 | box, 6 floats |
| 12 | collision shapes: number, place, size |
| 8 | not known |

A corner has 44 bytes: position (3 floats), normal (4 bytes), 8 bytes, texture coordinates (2 numbers of 16 bits), 16 bytes. The corner numbers have 2 bytes each and form triangles.

## Open questions and notes

- The two sources agree on the order of the head and on the structures of bone and mesh. The use of many numbers is not known to either.
- The structures were read from the source; no file was opened.

## Sources

- Date: <https://en.wikipedia.org/wiki/Diablo_III>
- [`AppearanceDefinitions.h`](https://github.com/Orabig/cainsarchive/blob/e8c511fafb483a3d50ff8a0f70a2488ad60afcb0/editor/src/AppearanceDefinitions.h)
- [`fmt_d3_app.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/demonsangel/Not%20Finished%20Or%20Tested/fmt_d3_app.py)
