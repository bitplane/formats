---
id: youyou-kengeki-musou-mdl
name: "Youyou Kengeki Musou model (MDL)"
also_known_as: ["Touhou: Blossom Blade"]
kinds: ["3D model or scene"]
extensions: ["mdl"]
mime_types: []
platforms: ["Windows"]
developers: ["Ankake Spa"]
first_released: "<=2011"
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

# Youyou Kengeki Musou model (MDL)

Models of the Japanese action game Youyou Kengeki Musou (妖々剣戟夢想). The game came out again in 2026 as Touhou: Blossom Blade; whether that version uses the same files is not known.

## How to recognise it

The file starts with the text `MgResourceHeadermdl`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows the meshes with their materials, with a plug-in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_KengekiMusou_mdl.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_KengekiMusou_mdl.py)
- Forum topic by the same author: [Youyou Kengeki Musou](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Youyou%20Kengeki%20Musou_6958.md)

## Samples

None recorded yet.

## Original software

- [Youyou Kengeki Musou](https://archive.org/details/youyou-kengeki-musou-japan), Ankake Spa, Windows, disc image

## Related formats

None known.

## Technical specification

Numbers have the low byte first and 4 bytes, unless stated. A name has its length (4 bytes) before it and one more byte.

The text at the start has a field of 32 bytes; 128 bytes follow that are not known. Then come blocks with names of four letters. Names with three letters end with a zero byte.

| Block | Content |
|---|---|
| `wwDD` | 120 bytes not known, number of meshes and another number, 2 bytes each |
| `mnd` | 124 bytes, not known |
| `msh` | a mesh |
| `ski` | bones: their number, 8 bytes, then for each a name of four letters, a number, 8 bytes, a matrix of 16 floating-point numbers, and 48 bytes; one name after the last bone |
| `mat` | a material: three numbers, eight floating-point numbers, 44 bytes, a number, 448 bytes, and the names of the textures for colour, normals and shine |
| `skl` | last block that is read |

A mesh has:

| Size | Meaning |
|---|---|
| 4 | kind |
| 4 | size of a corner, 56 or 72 |
| 4 | number of corners |
| 4 | number of triangles |
| 12 | three numbers, not known |
| … | corners |
| … | three corner numbers of 2 bytes for each triangle |
| … | name, if the kind is 0 |

| Size of a corner | Position | Normal | Texture coordinates |
|---|---|---|---|
| 56 | 0 | not found | 28 |
| 72 | 0 | 28 | 44 |

## Open questions and notes

- How a mesh is tied to its material wasn't found. The plug-in takes them in the order in which they stand.
- No second reader was found by a web search and a search of the repositories on GitHub in December 2026.

## Sources

- Date: <https://www.gematsu.com/games/touhou-blossom-blade>
- [`fmt_KengekiMusou_mdl.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_KengekiMusou_mdl.py)
- [Youyou Kengeki Musou](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Youyou%20Kengeki%20Musou_6958.md)
