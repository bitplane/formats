---
id: with-your-destiny-msh
name: "With Your Destiny mesh (MSH)"
also_known_as: ["WYD MSH"]
kinds: ["3D model or scene"]
extensions: ["msh"]
mime_types: []
platforms: ["Windows"]
developers: ["JoyImpact"]
first_released: "<=2003"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# With Your Destiny mesh (MSH)

Meshes of the Korean online game With Your Destiny, often called WYD.

## How to recognise it

There is no mark. The first number is mostly 0; the topic knows one file with `FF FF FF FF`. The size of a corner, at byte 12, is one of 32, 36, 40, 44 and 48.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows the mesh with a plug-in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_WithYourDestiny_msh.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_WithYourDestiny_msh.py)
- Forum topic from 2012: [Help file .MSH WYD](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Help%20file%20.MSH%20WYD%20%28With%20your%20Destiny%29_8243.md)

## Samples

- [`5070_bn010401.zip`](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/file/5070_bn010401.zip) (28,451 bytes): a model of the game, from a topic of the XeNTaX forum

## Original software

Not found. archive.org was searched for the game under its names "With Your Destiny" and "Supreme Destiny". The [first page of its English site](https://web.archive.org/web/20090105164327/http://wydglobal.com/) of January 2009 is saved, but no copy of the installer was found.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | mostly 0 |
| 4 | 8 | two numbers, not known |
| 12 | 4 | size of a corner |
| 16 | 4 | not known |
| 20 | 4 | number of bones, b |
| 24 | 4 | number of corners, n |
| 28 | 4 | number of corner numbers, i |

| Part | Size |
|---|---|
| a matrix for each bone, 16 floating-point numbers | b × 64 |
| a number for each bone | b × 4 |
| corners | n × size of a corner |
| corner numbers of the triangles | i × 2 |

| Size of a corner | Position | Normal | Texture coordinates |
|---|---|---|---|
| 32 | 0 | 12 | 24 |
| 36 | 0 | 16 | 28 |
| 40 | 0 | 20 | 32 |
| 44 | 0 | 24 | 36 |
| 48 | 0 | 28 | 40 |

The bytes between the position and the normal grow by 4 with each step. They hold weights and bone numbers.

## Open questions and notes

- The texture has the same name with the ending `.wys`. It is a [DDS](../d/directdraw-surface.md) file in which the first four letters were changed to `WS10` and the letters of the compression were changed too.

## Sources

- Date: <https://en.wikipedia.org/wiki/With_Your_Destiny>
- [`fmt_WithYourDestiny_msh.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_WithYourDestiny_msh.py)
- [Help file .MSH WYD](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Help%20file%20.MSH%20WYD%20%28With%20your%20Destiny%29_8243.md)
