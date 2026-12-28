---
id: travia-2-model
name: "Travia 2 model (CMX, BLK, MSH)"
also_known_as: ["Travia 2 CMX"]
kinds: ["3D model or scene"]
extensions: ["cmx", "blk", "msh"]
mime_types: []
platforms: ["Windows"]
developers: ["Jaemi Interactive"]
first_released: "<=2010"
date_basis: "sourced limit: news of December 2010 about the second closed test of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Travia 2 model (CMX, BLK, MSH)

Models of the Korean online role-playing game Travia 2. There are three kinds of file with a similar start. The bones of figures are named in `.cmx`.

## How to recognise it

| First three letters | Ending |
|---|---|
| `CMX`, `BLK` or `SIN` | `.cmx`, `.blk` or `.msh` |

The plug-in accepts any of the three marks and then goes by the ending. It doesn't say which mark belongs to which ending.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows the three kinds of model with a plug-in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_Travia2_cmx.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_Travia2_cmx.py)

## Samples

None recorded yet.

## Original software

Not found. The [download page of the game](https://web.archive.org/web/20110830020417/http://www.travia2.co.kr:80/pds/client_01.asp) of August 2011 (archived copy) names the installer `Travia2_KOR_Live_20110823.exe`, but no saved copy of the file was found. archive.org was searched for the game and for its later western name, Erebus.

## Related formats

None known.

## Technical specification

Numbers have 4 bytes and the low byte first. Names have their length before them. All three kinds start with the three letters and ten floating-point numbers.

### CMX

| Size | Meaning |
|---|---|
| 4 | number of bones |
| … | names of the bones |
| … | name of the model |
| … | name of the material |
| 4 | not known |
| 4 | number of triangles, t |
| 4 | number of corners, n |
| t × 12 | three corner numbers for each triangle |
| n × 36 | corners |

A corner has:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | not known |
| 4 | 12 | position |
| 16 | 12 | normal |
| 28 | 8 | texture coordinates |

### BLK

| Size | Meaning |
|---|---|
| 152 | not known |
| 8 | two numbers, not known |
| … | name of the material |
| 8 | not known |
| 4 + n × 12 | number of corners, positions |
| 4 + t × 12 | number of triangles, three corner numbers for each |
| t × 144 | not known, 48 bytes for each corner number |

What follows isn't clear: the plug-in reads no normals and no texture coordinates here.

### MSH

| Size | Meaning |
|---|---|
| 152 | not known |
| 4 | number of meshes |
| 4 | number of materials |
| 4 | not known |
| … | names of the materials |

Each mesh has:

| Size | Meaning |
|---|---|
| 4 | number of positions, n |
| 4 | number of normals, m |
| 4 | number of texture coordinates, u |
| 4 | not known |
| n × 12 | positions |
| u × 12 | texture coordinates; three numbers, of which the first two are used |
| m × 12 | normals |
| 4 | number of the material |

There are no corner numbers: each three corners in a row make a triangle.

## Open questions and notes

- No second description was found. A web search, a search of the repositories on GitHub and a look at the old XeNTaX forum brought only [a topic about the packed archives](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/%5BRequest%5D%20Travia%202_8148.md).

## Sources

- Date: <https://www.gamemeca.com/view.php?gid=123054>
- [XeNTaX forum, topic about the archives of Travia 2](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/%5BRequest%5D%20Travia%202_8148.md)
- [`fmt_Travia2_cmx.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_Travia2_cmx.py)
