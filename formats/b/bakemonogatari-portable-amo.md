---
id: bakemonogatari-portable-amo
name: "Bakemonogatari Portable model (AMO)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["amo"]
mime_types: []
platforms: ["PlayStation Portable"]
developers: ["Bandai Namco Games"]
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
needs: ["samples", "date"]
---

# Bakemonogatari Portable model (AMO)

Figures of the game after the series Bakemonogatari for the PlayStation Portable.

## How to recognise it

The file begins with `#AMO`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows the points of the model with a plug-in, no faces |
| mxs_bakemonogatari_psp | a script that brings the model into 3ds Max |
| bakemonogatari-portable-research | writes OBJ with textures (AI-written) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_BakemonogatariPSP_amo.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_BakemonogatariPSP_amo.py)
- Script for 3ds Max: [`imp_bakemonogatari.ms`](https://github.com/coreynguyen/mxs_bakemonogatari_psp/blob/a2c5631fbaf5769f4230c3cf521c207e0e394b50/imp_bakemonogatari.ms)
- Notes of the project bakemonogatari-portable-research, written with the help of an AI: [model-format.md](https://github.com/vVKamiVv/bakemonogatari-portable-research/blob/ec9c481c50be23758d8e5f2ee6566a1983779ac4/docs/model-format.md)

## Samples

None recorded yet.

## Original software

- [Bakemonogatari Portable](https://archive.org/details/bakemonogatari-portable), 2012, PlayStation Portable, Japanese disc

## Related formats

None known.

## Technical specification

Numbers have the low byte first and 4 bytes. This follows the notes of the bakemonogatari-portable-research project, which studied how the game draws its models. The header and the records agree with the two plug-ins.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `#AMO` |
| 4 | 4 | length of the header, 0x30 |
| 16 | 4 | number of nodes |
| 20 | 4 | position of the nodes, 32 bytes each |
| 24 | 4 | number of blocks with geometry |
| 28 | 4 | position of their list, 4 bytes for the position of each block |
| 32 | 4 | number of variants for each node |
| 36 | 4 | position of the names of the nodes, 32 bytes each |

**Node:** number, position of its list of variants, and the positions of its first child, next sibling and parent (0 for none). A variant has 16 bytes: number of the block with geometry, number of the record in it, position of the record, 0. Faces, eyes and hands are changed in this way.

**Block with geometry:** begins with `#AMG`. At byte 16 it has the number of its records, at 20 their position and at 28 the position of their names. All positions count from the start of the block. The first block holds one record for each node, the others one record each.

**Record, 80 bytes:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 16 | rotation as a quaternion (x, y, z, w) |
| 16 | 16 | position x, y, z and 1 |
| 32 | 16 | scale x, y, z and 1 |
| 48 | 4 | flags |
| 52 | 4 | position of the data |
| 56 | 12 | positions of child, sibling and parent |

The data have a number, the position of the list of materials (0 if there is no mesh), a number and the position of the weights.

**List of materials:** their number and the position of a table with the position of each; both count from the start of the list. A material has 64 bytes: a middle point at 0, colours for ambient, diffuse and specular light at 24, 28 and 32, the power at 36, flags at 40, the number of the texture at 44 (-1 for none).

**Pieces of the mesh:** they stand behind the material, 16 bytes each: position of the next piece (0 for the last), position of the corner points, and two commands for the graphics chip of the PSP. The first command gives the layout of a corner point, the second the number of corner points in its low 16 bits and the kind in bits 16 to 18: 3 for single triangles, 4 for a strip. There are no indices.

| Layout | Size | Parts, all floating-point but the colour |
|---|---|---|
| 0x1E3 | 32 | texture coordinates, normal, position |
| 0x19F | 24 | texture coordinates, colour (4 bytes), position |
| 0x19C | 16 | colour, position |
| 0x1E0 | 24 | normal, position |

The textures are in a file of the same name with the ending `.amt`, which begins with `#AMT`.

## Open questions and notes

- The two plug-ins and the notes disagree about the corner points. The Noesis plug-in takes the position from the first 12 bytes, and the 3ds Max script reads position, normal, texture coordinates. The notes say the reverse: texture coordinates, normal, position. That is also the order in which the graphics chip expects them.
- The notes were written with the help of an AI. Their authors compared the result with pictures of the running game. Nothing was tested for this page.
- How the weights are packed is described in another file of the project and was not read.

## Sources

- [`fmt_BakemonogatariPSP_amo.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_BakemonogatariPSP_amo.py)
- [`imp_bakemonogatari.ms`](https://github.com/coreynguyen/mxs_bakemonogatari_psp/blob/a2c5631fbaf5769f4230c3cf521c207e0e394b50/imp_bakemonogatari.ms)
- [model-format.md](https://github.com/vVKamiVv/bakemonogatari-portable-research/blob/ec9c481c50be23758d8e5f2ee6566a1983779ac4/docs/model-format.md)
- Date: [Wikipedia: Bakemonogatari](https://en.wikipedia.org/wiki/Bakemonogatari), 23 August 2012. Also the maker
