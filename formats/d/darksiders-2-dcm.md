---
id: darksiders-2-dcm
name: "Darksiders II model (DCM)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["dcm"]
mime_types: []
platforms: ["Windows"]
developers: ["Vigil Games"]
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

# Darksiders II model (DCM)

Models of the action game Darksiders II. A file holds one or more meshes, with bones or without.

## How to recognise it

No mark. The first number is the position of the meshes, the second their number.

## Versions and variants

The new edition of 2015, called Deathinitive Edition, has the same models with the ending `.2`. The header is the same, but some parts of the data are wider; see below.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows and converts the model with a plug-in |
| Darksiders-Blender-Addon | opens and writes the `.2` files of the edition of 2015 in Blender (AI-written) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_DarkSiders2_dcm.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_DarkSiders2_dcm.py)
- Notes of the Darksiders add-on for Blender, in Spanish, written with the help of an AI: [formato.md](https://github.com/BOTProT800/Darksiders-Blender-Addon/blob/c327c1a95b0f62946e27ba325b0b8fc04063847b/docs/formato.md)

## Samples

None recorded yet.

## Original software

- [Darksiders II](https://archive.org/details/Darksiders_II_CSF), Vigil Games, August 2012, the files of the edition at Steam, for Windows
- [Darksiders II, two discs](https://archive.org/details/darksiders-ii), 2012, for Windows

None of them was opened for this page. The data stand inside `.upak` archives, such as `media.upak`.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. Texts have their length in front, 2 bytes.

1. Position of the meshes, number of meshes (4 bytes each).
2. A count, then for each mesh the number of its indices and another number (2 bytes each).
3. A count, then for each mesh the number of its corner points and another number (2 bytes each). The count and the numbers can be negative; the sign is dropped.
4. A third count of the same kind, then a number and a floating-point number for each mesh.
5. For each mesh: its kind (1 byte: 0 fixed, 1 with bones), a byte, the number of corner points, two numbers, number of parts, number of bones, 6 floating-point numbers. With kind 1 the bones follow: a byte, the name, a matrix of 16 floating-point numbers, a number. Then the parts: a byte, the name, the material, a number, then number of corner points, first corner point, number of indices, first index.
6. The data of each mesh, with two sizes in front.

In a mesh with bones the data are the indices (2 bytes each), 12 bytes for each corner point, the corner points with 52 bytes each and the position at byte 4, then 16 and 4 more bytes for each. In a fixed mesh they are the indices, the positions (3 floating-point numbers each), 20 more bytes for each corner point, and 16 for each entry of the third count.

The corners of a triangle go round the other way than Noesis expects.

Bytes for each corner point after the indices, as given in the notes for the two editions:

| Mesh | Part | DCM of 2012 | `.2` of 2015 |
|---|---|---|---|
| with bones | texture coordinates and more | 12, coordinates as 16-bit floating-point numbers | 20, coordinates as 32-bit floating-point numbers |
| with bones | position at byte 4, normal at 20 | 52 | 52 |
| with bones | weights | 16 | 16 |
| with bones | numbers of bones, counted within the mesh | 4 | 4 |
| fixed | position | 12 | 12 |
| fixed | texture coordinates and more | 20 | 48 |
| fixed | last part | 16 | 16 |

## Open questions and notes

- In a fixed mesh the plug-in takes the number of bones as the number of parts. The notes confirm this: two of the numbers change their meaning between the two kinds.
- The notes on the edition of 2015 come from an add-on that was written with the help of an AI. Its notes say that files of that edition were tested, and that the original edition is not supported.
- The add-on also describes the skeletons (`.o3d`) and movements (`.anm`) of the game.

## Sources

- Date: <https://en.wikipedia.org/wiki/Darksiders_II>
- [`fmt_DarkSiders2_dcm.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_DarkSiders2_dcm.py)
- [formato.md](https://github.com/BOTProT800/Darksiders-Blender-Addon/blob/c327c1a95b0f62946e27ba325b0b8fc04063847b/docs/formato.md)
