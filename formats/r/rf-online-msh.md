---
id: rf-online-msh
name: "MSH model (RF Online)"
also_known_as: ["MESH08"]
kinds: ["3D model or scene"]
extensions: ["msh"]
mime_types: []
platforms: ["Windows"]
developers: ["CCR"]
first_released: "<=2004"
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

# MSH model (RF Online)

The models of the online game RF Online (2004), in an older form without a signature and a newer one with it.

## How to recognise it

The newer form starts with the letters `MESH08`. The older one starts with the number of parts (2 bytes), which is small; the reader takes 1 to 50.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis with the [plugin by finale00](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_RFOnline_msh.py) | reads the meshes with the names of the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Noesis plugin `fmt_RFOnline_msh.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_RFOnline_msh.py)

## Samples

None recorded yet.

## Original software

- [RF Online, disc 1](https://archive.org/details/RISINGFORCE-BRDISC1) (Level Up! Interactive, 2006, Windows): the Brazilian version
- [RF Online, disc 2](https://archive.org/details/RISINGFORCE-BRDISC2)
- [RF Online, disc 3](https://archive.org/details/RISINGFORCE-BRDISC3)
- [RF Online Episode 2](https://archive.org/details/rfonline-ep2-installer) (Codemasters, October 2007, Windows): installer
- [RF Online Episode 1, GIGA Final Collection](https://archive.org/details/rf-online-giga-final-collection) (2007, Windows)

## Related formats

None known.

## Technical specification

Numbers have the low byte first. Coordinates are floating point numbers of 4 bytes. The older form has the number of parts at the start (2 bytes), the newer one `MESH08` and then that number (2 bytes). A part starts in both forms like this:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 100 | name |
| 100 | 100 | second name, unknown |
| 200 | 192 | three matrices of 4 × 4 numbers; the first places the part in the model |
| 392 | 2 | number of points in the older form |
| 394 | 2 | number of triangles in the older form |
| 396 | 2 | number k in the older form |
| 398 | 204 | file name of the texture with a path |
| 602 | 91 | unknown |

**Older form.** After these 693 bytes:

- Points, 28 bytes each: x, y, z, an unknown number (4 bytes), normal x, y, z.
- Triangles, 88 bytes each: three point numbers from 0 on (4 bytes each), 36 unknown bytes, then for each corner u, v and a third number, then 4 unknown bytes. The reader turns v round (−v). So each corner of a triangle has its own place on the texture.
- Number of bones (4 bytes) and 100 bytes for each.
- k records of 40 unknown bytes.

**Newer form.** The three numbers at 392 have another, unknown meaning. After the 693 bytes come the number of points (2 bytes) and 64 bytes for each: place at 0, normal at 32, place on the texture at 44, the rest unknown. Then the number of indexes (2 bytes) and the indexes, 2 bytes each, three for a triangle.

## Open questions and notes

- The reader only reads the first part of a file in the newer form. What stands after it isn't known.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/RF_Online>
- [Noesis plugin `fmt_RFOnline_msh.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_RFOnline_msh.py)
