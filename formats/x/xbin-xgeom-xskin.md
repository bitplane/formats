---
id: xbin-xgeom-xskin
name: "Cloud Nine and Argo Online models (XGEOM, XSKIN)"
also_known_as: ["xBin model"]
kinds: ["3D model or scene"]
extensions: ["xgeom", "xskin"]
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

# Cloud Nine and Argo Online models (XGEOM, XSKIN)

Models of the online games Cloud Nine and Argo Online (the plug-in calls it Argos Online). XGEOM is for objects, XSKIN for figures. They use the same frame as the [textures of these games](../x/xbin-xtexture.md).

## How to recognise it

The file begins with `xbin` and the bytes `0D 0A`. In XSKIN the name of the kind, `xSkin`, follows at byte 12, with its length (2 bytes) in front.

## Versions and variants

Argo Online has three kinds of corner points, with 32, 56 and 48 bytes. Cloud Nine has only the first.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows and converts the models with a plug-in for each game and kind |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-ins for Noesis: [`fmt_CloudNine_xgeom.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_CloudNine_xgeom.py), [`fmt_CloudNine_xskin.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_CloudNine_xskin.py), [`fmt_Argos_xgeom.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_Argos_xgeom.py)

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for the names of the games: Cloud Nine, Argo Online and Argos. No site of the maker is known.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. Texts have their length in front (2 bytes) and also a zero byte at the end that the length doesn't count.

**Cloud Nine, XGEOM and XSKIN**

1. `xbin`, `0D 0A`, two numbers of 2 bytes. In XSKIN the second may be the number of meshes.
2. The name of the kind, the name of the mesh, one byte.
3. A box of 6 floating-point numbers, two numbers of 4 bytes.
4. Number of corner points and number of indices, 2 bytes each.
5. The corner points, 32 bytes each: position, normal (3 floating-point numbers each), texture coordinates (2).
6. The indices, 2 bytes each, three for a triangle.
7. The material: name, one byte, 17 floating-point numbers. Then three times a number that says whether the name of a texture follows: colour, gloss, normals. The way of blending comes at the end as a text.

In XSKIN the weights of the bones follow; they are not understood.

**Argo Online, XGEOM**

The four numbers after `0D 0A` have 2 bytes each. Then come the name of the mesh, 9 unknown bytes, a second name, a byte, the kind of the corner points (one byte), two more bytes, 4 unknown bytes, and the counts and lists as above.

| Kind | Bytes for a corner point |
|---|---|
| 1 | 32 |
| 2 | 56 |
| 3 | 48 |

Position, normal and texture coordinates stand in the first 32 bytes in all three. At the end there is the name of a file with the materials.

## Open questions and notes

- All three plug-ins are by the same author.
- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.

## Sources

- [`fmt_CloudNine_xgeom.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_CloudNine_xgeom.py)
- [`fmt_CloudNine_xskin.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_CloudNine_xskin.py)
- [`fmt_Argos_xgeom.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_Argos_xgeom.py)
