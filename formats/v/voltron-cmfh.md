---
id: voltron-cmfh
name: "Voltron model (CMFH)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["cmfh"]
mime_types: []
platforms: ["Xbox 360"]
developers: ["Behaviour Interactive"]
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
needs: ["date", "samples", "original software"]
---

# Voltron model (CMFH)

Models of the Xbox 360 game Voltron: Defender of the Universe. The materials are named in a text file next to the model, `<name>_mat.txt`; the textures are JPEG files.

## How to recognise it

A file starts with 4 bytes that the readers skip. The number of corners is at 8 and the number of triangles at 12, with the high byte first.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows most models with a plug-in |
| 3D Object Converter | its author wrote in the forum topic that he could read the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_Voltron_cmfh.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_Voltron_cmfh.py)
- Forum topic from 2012 in which two people worked out the format: [Voltron xbox360 cmfh to obj](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/%5Brequest%5DVoltron%20xbox360%20cmfh%20to%20obj_8269.md)

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for the game. The [site of the maker](https://web.archive.org/web/20101230103540/http://www.bhvr.com/) of December 2010 (archived copy) shows no download on its first page.

## Related formats

None known.

## Technical specification

Numbers have 4 bytes and the high byte first.

| Size | Meaning |
|---|---|
| 4 | mark |
| 4 | not known |
| 4 | number of corners, n |
| 4 | number of triangles, t |
| n × 80 | corners |
| t × 6 | three corner numbers of 2 bytes for each triangle |
| 4 | number of groups |
| … | groups |
| 2 | `01 01` |

A corner has the position at 0, the normal at 60 (both three floating-point numbers) and the texture coordinates at 72 (two). The 48 bytes between them are not known.

A group has:

| Size | Meaning |
|---|---|
| 4 | first corner |
| 4 | number of corners |
| 4 | first corner number |
| 4 | number of triangles |
| 4 | not known |
| 4 + n × 4 | a count and as many numbers; not known |

## Open questions and notes

- Four files of the game are different and can't be read this way: `desmodus`, `zarkon`, `voltron_synthoid` and `voltron`.

## Sources

- Date: <https://en.wikipedia.org/wiki/Voltron:_Defender_of_the_Universe_(video_game)>
- [`fmt_Voltron_cmfh.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_Voltron_cmfh.py)
- [Voltron xbox360 cmfh to obj](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/%5Brequest%5DVoltron%20xbox360%20cmfh%20to%20obj_8269.md)
