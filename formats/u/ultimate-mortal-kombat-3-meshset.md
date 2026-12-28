---
id: ultimate-mortal-kombat-3-meshset
name: "Ultimate Mortal Kombat 3 model (MESHSET)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["meshset"]
mime_types: []
platforms: ["iOS"]
developers: ["Electronic Arts"]
first_released: "<=2010"
date_basis: "sourced limit: the year of the version for iOS"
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

# Ultimate Mortal Kombat 3 model (MESHSET)

Models of the version of Ultimate Mortal Kombat 3 for the iPhone, which draws the old game with 3D figures.

## How to recognise it

There is no mark. After the number of meshes comes the name of the first mesh. The end of the file holds readable text in the style of the programming language C, with the words "Mesh set info block for this FBX file".

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows the second mesh of a file with a plug-in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_Ultimate_Mortal_Kombat_meshset.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_Ultimate_Mortal_Kombat_meshset.py)
- Forum topic from 2012: [Ultimate Mortal Kombat (iOS) .meshset](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Ultimate%20Mortal%20Kombat%20%5BiOS%5D%20.meshset_8255.md)

## Samples

None recorded yet.

## Original software

- [Ultimate Mortal Kombat 3 for iPad 1.2.56](https://archive.org/details/Ultimate_Mortal_Kombat__3_for_iPad_1.2.56_ios_3.2), Electronic Arts, iOS 3.2 or later. Its files were not looked through

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The number of meshes comes first (4 bytes). Each mesh has:

| Size | Meaning |
|---|---|
| 64 | name of the mesh |
| 64 | name of the material |
| 4 | number of corners, n |
| 4 | number of triangles, t |
| 4 | a floating-point number |
| t × 6 | three corner numbers of 2 bytes for each triangle |
| n × 26 | corners |

The plug-in takes the position from byte 6 of a corner, as three floating-point numbers. What the other bytes hold isn't known.

## Open questions and notes

- The plug-in always reads two meshes and shows the last. It says nothing about files with another number.
- The place of the position in a corner is a guess of the plug-in's author that gave a usable picture.

## Sources

- Date: <https://en.wikipedia.org/wiki/Ultimate_Mortal_Kombat_3>
- [`fmt_Ultimate_Mortal_Kombat_meshset.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_Ultimate_Mortal_Kombat_meshset.py)
- [Ultimate Mortal Kombat (iOS) .meshset](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Ultimate%20Mortal%20Kombat%20%5BiOS%5D%20.meshset_8255.md)
