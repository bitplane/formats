---
id: shaiya-3do-3dc-smod
name: "Shaiya models (3DO, 3DC, SMOD)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["3do", "3dc", "smod"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "samples", "original software"]
---

# Shaiya models (3DO, 3DC, SMOD)

Three simple mesh formats of the online game Shaiya. `.3do` has one mesh, `.3dc` one with bones, `.smod` several, each with its own texture.

## How to recognise it

There are no signatures. The reader goes by the ending of the file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis with the [plugin by finale00](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_ShaiyaOnline.py) | reads all three |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Noesis plugin `fmt_ShaiyaOnline.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_ShaiyaOnline.py)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have the low byte first and 4 bytes, point numbers 2 bytes. Coordinates are floating point. A name is its length (4 bytes) and the letters. A mesh is the number of points, the points, the number of triangles and three point numbers for each triangle.

**`.3do`:** a name, taken for that of the texture, and one mesh.

**`.3dc`:** an unknown number, the number of bones, a matrix of 16 numbers for each, and one mesh. In some files the number of bones is missing, and the points come right after the first number. The reader tries the first way, and if it fails, the second.

**`.smod`:** 40 unknown bytes and the number of meshes. For each a name of its texture and the mesh. At the end two corners of a box around all (24 bytes).

The points differ:

| Ending | Size | Place | Normal | Place on the texture |
|---|---|---|---|---|
| `.3do` | 32 | 0 | 12 | 24 |
| `.3dc` | 40 | 0 | 20 | 32 |
| `.smod` | 36 | 0 | 12 | 28 |

The 8 bytes at 12 in `.3dc` and the 4 bytes at 24 in `.smod` aren't used by the reader. For `.3do` and `.3dc` it takes a texture with the name of the file and the ending `.dds`.

## Open questions and notes

- In `.3dc` the 8 unknown bytes stand where weights and bone numbers would be. The reader doesn't say so.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- [Noesis plugin `fmt_ShaiyaOnline.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_ShaiyaOnline.py)
