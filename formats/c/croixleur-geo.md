---
id: croixleur-geo
name: "Croixleur model (GEO)"
also_known_as: ["Touhou Maihana GEO"]
kinds: ["3D model or scene"]
extensions: ["geo"]
mime_types: []
platforms: ["Windows"]
developers: ["souvenir circ."]
first_released: "<=2011"
date_basis: "sourced limit: the date of the trial of Touhou Maihana"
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

# Croixleur model (GEO)

Models of the Japanese action games Croixleur and Touhou Maihana. The textures stand in the same file.

## How to recognise it

The file begins with `geo` and a zero byte. A number follows: 4100 (`04 10 00 00`) in Croixleur, 4354 (`02 11 00 00`) in Touhou Maihana.

## Versions and variants

| Version | Game | Differences |
|---|---|---|
| 4100 | Croixleur | names of meshes have 32 bytes; textures as plain pixels |
| 4354 | Touhou Maihana, 2012 | names of meshes have 64 bytes; textures as [DDS](../d/directdraw-surface.md) files; two lists of indices for each mesh |

The author of both plug-ins wrote that the two games use the same format, perhaps in different versions.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows and converts the model with a plug-in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_croixleur_geo.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_croixleur_geo.py), and for the textures [`tex_croixleur_rin.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/Textures/tex_croixleur_rin.py)
- Plug-in for the files of Touhou Maihana: [`fmt_TouhouMaihana_geo.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_TouhouMaihana_geo.py)
- Forum topic from 2012, by the same author: [Touhou Maihana](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Touhou%20Maihana_9438.md)

## Samples

None recorded yet.

## Original software

- [Croixleur](https://archive.org/details/Croixleur), January 2013, for Windows
- [Touhou Maihana, trial](https://archive.org/details/maihana-soumakyou-uniting-barrage-action-c81-trial-version), December 2011, for Windows

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first and 4 bytes. Names have 32 bytes.

### Version 4100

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

### Version 4354

The header is the same up to byte 136, but the number at 16 is known here: it counts the materials. The positions of the textures follow, one more than there are textures; the last one is the end. Then come the materials, the textures and the meshes.

**Material:** name, a number, four floating-point numbers, the number of the texture (255 for none), 524 unknown bytes.

**Texture:** 12 unknown bytes, name, width, height, a number, two numbers of 2 bytes, the size of the data, and a DDS file.

**Mesh:**

| Size | Meaning |
|---|---|
| 64 | name |
| 4 | not known |
| 4 | number of face groups |
| n × 8 | for each group: number of triangles, number of the material |
| 28 | a number, two floating-point numbers, four numbers; not known |
| 4 | number of positions |
| 4 | number of normals |
| 4 | number of texture coordinates |
| 4 | number of entries of a first unknown list |
| 4 | number of triangles |
| 4 | number of entries of a second unknown list |
| 128 | two matrices of 16 floating-point numbers |

After it come the positions (12 bytes each), the normals (12), the texture coordinates (8), the first unknown list (4 each, mostly −1), three corner numbers of 4 bytes for each triangle, three numbers of texture coordinates in the same way, and 12 unknown bytes for each triangle. Each entry of the second unknown list has a number, a count and as many pairs of 8 bytes; these may be weights.

## Open questions and notes

- The plug-in doesn't connect material and texture and skips the weights.
- A web search and a search of the repositories on GitHub in December 2026 found no description or reader by anyone else.

## Sources

- Date: the list of files of the [trial of Touhou Maihana](https://archive.org/details/maihana-soumakyou-uniting-barrage-action-c81-trial-version)
- Developer: [Wikipedia: List of Touhou Project fangames](https://en.wikipedia.org/wiki/List_of_Touhou_Project_fangames), where the game stands as Touhou Azure Reflections (舞華蒼魔鏡)
- [`fmt_TouhouMaihana_geo.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_TouhouMaihana_geo.py)
- [XeNTaX forum: Touhou Maihana](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Touhou%20Maihana_9438.md)
- [`fmt_croixleur_geo.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_croixleur_geo.py)
- [`tex_croixleur_rin.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/Textures/tex_croixleur_rin.py)
