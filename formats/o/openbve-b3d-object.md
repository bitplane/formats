---
id: openbve-b3d-object
name: "OpenBVE B3D object"
also_known_as: ["BVE object", "B3D"]
kinds: ["3D model or scene"]
extensions: ["b3d"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["OpenBVE project"]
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
needs: []
---

# OpenBVE B3D object

A piece of scenery or of a train for the railway simulator OpenBVE. The file is text and builds the object with simple commands.

## How to recognise it

The commands stand in sections that begin with the line `[MeshBuilder]`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| OpenBVE | the simulator; it shows the objects along a route or in a train |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenBVE: the .b3d object format](https://openbve-project.net/documentation/HTML/object_b3d.html)

## Samples

- [Signal posts of OpenBVE](https://github.com/leezer3/OpenBVE/tree/9455637f2692028d27f6015ac4ed7d453dd80547/assets/Compatibility/Signals): files such as [`DB/signal_post.b3d`](https://github.com/leezer3/OpenBVE/blob/9455637f2692028d27f6015ac4ed7d453dd80547/assets/Compatibility/Signals/DB/signal_post.b3d)

## Original software

- [OpenBVE, downloads](https://openbve-project.net/download/): the project's own page, with programs for Windows, Linux and macOS
- [OpenBVE 1.14.1.4](https://github.com/leezer3/OpenBVE/releases/tag/1.14.1.4) (Windows, Linux, macOS)

## Related formats

- [Blitz3D model (B3D)](../b/blitz3d-model.md): a binary format with the same ending

## Technical specification

One command stands on each line: a name, a space, and values with commas between them. Upper and lower case don't matter. An empty value stands for a default. A semicolon starts a comment.

| Command | Meaning |
|---|---|
| `[MeshBuilder]` | starts a new group of faces with the same look |
| `Vertex` x, y, z, nx, ny, nz | a point in metres, and its normal. If the normal is left out it is worked out. |
| `Face` v1, v2, ... | a convex face, seen from one side |
| `Face2` v1, v2, ... | the same, seen from both sides |
| `Cube`, `Cylinder` | add ready-made points and faces |
| `Translate`, `Scale`, `Rotate`, `Shear`, `Mirror` | change the points of this group. With `All` at the end they change the earlier groups too. |
| `Color` red, green, blue, alpha | 0 to 255 |
| `EmissiveColor` | colour of the glow |
| `BlendMode` | how the face is mixed with what is behind it, and its glow |
| `Load` day, night | file names of the textures for day and night |
| `Transparent` red, green, blue | pixels of the texture with exactly this colour are not drawn |
| `Coordinates` v, x, y | position in the texture for a point |

Points are counted from 0 in each group. x points to the right, y up and z forward. The corners of a face run clockwise when seen from the front. In the texture, 0, 0 is the upper left corner and 1, 1 the lower right.

## Open questions and notes

OpenBVE has a second object format with the ending `.csv`, which its documentation describes on a page of its own. That page was not opened here.

No independent reader was searched for.

## Sources

- [OpenBVE: the .b3d object format](https://openbve-project.net/documentation/HTML/object_b3d.html)
