---
id: requiem-hurts-xm
name: "Requiem Hurts model (XM)"
also_known_as: ["Illusion XM"]
kinds: ["3D model or scene"]
extensions: ["xm"]
mime_types: []
platforms: ["Windows"]
developers: ["Illusion"]
first_released: "<=2001"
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

# Requiem Hurts model (XM)

Models of Requiem Hurts, a Windows game of the Japanese maker Illusion. One file holds the meshes and also the texture pictures.

## How to recognise it

No identifying bytes are known. The file begins with a name in a field of 64 bytes. The ending `.xm` also belongs to music files of the program FastTracker II, which have nothing to do with these.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows and converts models with a plug-in; it loads all `.xm` files of the folder together |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_Illusion_xm.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_Illusion_xm.py)

## Samples

None recorded yet.

## Original software

- [Requiem Hurts, trial version](https://archive.org/details/RequiemHurtsDemo) (Illusion, Windows)
- [Requiem Hurts](https://archive.org/details/RequiemHurts) (Illusion, Windows): the whole game, for adults

## Related formats

None known.

## Technical specification

Numbers are 4 bytes, low byte first. Every name has a field of 64 bytes, filled up with zero bytes.

File:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 64 | name of the model |
| 64 | 4 | not known |
| 68 | 4 | number of meshes |

Each mesh:

| Size | Meaning |
|---|---|
| 64 | name of the frame |
| 64 | a second name |
| 256 | not known |
| 4 | not known |
| 4 | number of parts |
| 8 | not known |
| 16 | four numbers, not known |
| 104 or 120 | not known: 104 bytes if all four numbers before are different from zero, otherwise 120 |
| 64 | 4 × 4 floating-point matrix that places the mesh, first row first |
| 128 | two more matrices, not known |

Then the parts of this mesh:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 64 | name of the material |
| 64 | 64 | name of the texture |
| 128 | 64 | name of a mask picture |
| 192 | 4 | number of triangles |
| 196 | 4 | not known |
| 200 | 4 | size of the texture in bytes |
| 204 | 4 | not known |
| 208 | 4 | place of the texture, from the start of the file |
| 212 | 4, 4 | not known |

The corner points of the part follow at once, 32 bytes each: position (3 floating-point numbers), normal (3) and texture coordinates (2). There is no list of indices: every three corner points make a triangle.

A texture is a picture file at the place given. The plug-in hands it on as a [BMP](../b/bmp.md).

## Open questions and notes

- The plug-in is the only reader that was found. A web search and a search of the repositories on GitHub in December 2026 brought no other description.
- The plug-in does not check the kind of file before it reads.

## Sources

- Date: <https://en.wikipedia.org/wiki/Illusion_Soft>
- [`fmt_Illusion_xm.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_Illusion_xm.py)
