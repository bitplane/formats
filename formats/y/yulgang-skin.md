---
id: yulgang-skin
name: "SKIN mesh (Yulgang, Scions of Fate)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["skin"]
mime_types: []
platforms: ["Windows"]
developers: ["KRG Soft"]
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
needs: ["date"]
---

# SKIN mesh (Yulgang, Scions of Fate)

The meshes of figures in the online game Yulgang, also sold as Scions of Fate. One file has one mesh.

## How to recognise it

There is no signature. The reader checks nothing.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis with the [plugin by finale00](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_Yulgang_skin.py) | reads the mesh and the texture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Noesis plugin `fmt_Yulgang_skin.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_Yulgang_skin.py)

## Samples

The version of 2016 linked below has thousands of files in its folder `datas/Mesh`, for example `ACFA00050.skin` (37,721 bytes) and `ACFA00060.skin` (38,833 bytes).

## Original software

- [Yulgang, version 1969](https://archive.org/details/yulgang_v1969): Korean, with the unpacked game and its updates
- [Yulgang, Thai version 10.40](https://archive.org/details/YulgangFULLSETUP10.40): 2014, an installer
- [Yulgang, Thai disc](https://archive.org/details/Yulgang): 2006, disc image

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. Coordinates are floating point.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | unknown |
| 1 | 4 | number of points |
| 5 | 4 | number of triangles |
| 9 | 8 | unknown |
| 17 | 24 | 6 floating point numbers, not used by the reader |
| 41 | 128 | 32 floating point numbers, not used by the reader |
| 169 | 48 each | points: place at 0, normal at 28, place on the texture at 40 |
| | 6 each | triangles: three point numbers of 2 bytes |

The 16 bytes of a point from 12 on aren't used by the reader. The file doesn't name a texture: the reader takes one with the same name and the ending `.d2s`.

## Open questions and notes

- This rests on one reader, which doesn't look at the end of the file. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Scions_of_Fate>
- [Noesis plugin `fmt_Yulgang_skin.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_Yulgang_skin.py)
- Date and maker: <https://en.wikipedia.org/wiki/Scions_of_Fate>
