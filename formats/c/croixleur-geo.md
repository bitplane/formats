---
id: croixleur-geo
name: "Croixleur model (GEO)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["geo"]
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

# Croixleur model (GEO)

Models of the Japanese action game Croixleur. The textures stand in the same file.

## How to recognise it

The file begins with `geo`, a zero byte and the number 4100 (`04 10 00 00`).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows and converts the model with a plug-in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_croixleur_geo.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_croixleur_geo.py), and for the textures [`tex_croixleur_rin.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/Textures/tex_croixleur_rin.py)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have the low byte first and 4 bytes. Names have 32 bytes.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `geo`, zero |
| 4 | 4 | version, 4100 |
| 8 | 4 | not known |
| 12 | 4 | number of meshes |
| 16 | 4 | not known |
| 20 | 4 | number of textures |
| 24 | 108 | 27 floating-point numbers |
| 132 | 4 | not known |
| 136 | 64 | positions of the textures, 4 bytes each; so 16 at the most |

The positions of the meshes follow, 4 bytes each.

**Mesh:** name; a number; its material; the number of materials, with one more number if there is one and two if there are more; the materials. Then 7 values, the number of corner points, of normals, of triangles, of bones and of weights, and 50 floating-point numbers. The data follow: positions (3 floating-point numbers each), normals (3), texture coordinates (2), 4 unknown bytes for each corner point, 8 bytes for each weight, and the indices with 4 bytes each, three for a triangle.

**Material:** name, a number, 4 floating-point numbers, the number of the texture (1 byte), 39 unknown bytes.

**Texture:** `ringtex2`, a number, name, width and height, three numbers, then the pixels as red, green, blue and opacity.

## Open questions and notes

- The plug-in doesn't connect material and texture and skips the weights.
- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.

## Sources

- [`fmt_croixleur_geo.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_croixleur_geo.py)
- [`tex_croixleur_rin.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/Textures/tex_croixleur_rin.py)
