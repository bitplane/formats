---
id: metasequoia-mqo
name: "Metasequoia document (MQO)"
also_known_as: ["Metasequoia model"]
kinds: ["3D model or scene"]
extensions: ["mqo", "mqoz", "mqx", "mqm"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Osamu Mizuno", "tetraface"]
first_released: "1999"
date_basis: "sourced: the year of the program's first release; the format was described from version 1.0 on"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Metasequoia document (MQO)

The scenes and models of Metasequoia, a Japanese 3D modelling program by Osamu Mizuno, now sold by tetraface. The main file is plain text with named chunks, and the maker publishes its layout.

## How to recognise it

The first line is `Metasequoia Document`, the second `Format Text Ver 1.0`, 1.1 or 1.2.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.0 | | faces with 4 points at most | [maker](https://www.metaseq.net/en/format.html) |
| 1.1 | | faces with 5 or more points; Metasequoia 4.0 or later | [maker](https://www.metaseq.net/en/format.html) |
| 1.2 | | text in UTF-8; Metasequoia 4.7 or later | [maker](https://www.metaseq.net/en/format.html) |

Endings that belong to it:

- `.mqo`: the document
- `.mqx`: an XML file next to it with data of plug-ins
- `.mqoz`: a zip archive with the `.mqo`, the `.mqx` and a small picture
- `.mqm`: a document with materials alone
- `.mqp` and `.mqb`: palettes and brushes for painting

## What opens it

| Program | What it does |
|---|---|
| [Metasequoia](https://www.metaseq.net/en/) | reads and writes |
| [blender-mqo](https://github.com/nutti/blender-mqo) | add-on for Blender under the MIT licence: reads and writes objects, texture places, materials, the mirror and weights. [Source of the reader](https://github.com/nutti/blender-mqo/blob/08a09b42e7bc179c17fef08035074054836ef1d5/src/blender_mqo/utils/mqo_file.py) |
| [pymeshio](https://pythonhosted.org/pymeshio/pymeshio.mqo-pysrc.html) | Python module with a reader for MQO |
| Noesis with the [plugin by finale00](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_Metasequoia_mqo.py) | reads the mesh and the materials |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Metasequoia file format specification](https://www.metaseq.net/en/format.html), by the maker, 2019; covers versions 1.0 to 4.7 of the program

## Samples

Seven models that came with the shareware version of about 2001, all in version 1.0 of the format. `CAT.MQO` keeps its points in `BVertex` chunks:

- [ARM.MQO](https://archive.org/download/Metaseq/Metaseq/ARM.MQO)
- [BODY.MQO](https://archive.org/download/Metaseq/Metaseq/BODY.MQO)
- [CAT.MQO](https://archive.org/download/Metaseq/Metaseq/CAT.MQO)
- [FLY.MQO](https://archive.org/download/Metaseq/Metaseq/FLY.MQO)
- [NAS.MQO](https://archive.org/download/Metaseq/Metaseq/NAS.MQO)
- [PRINCESS.MQO](https://archive.org/download/Metaseq/Metaseq/PRINCESS.MQO)
- [SAKANA.MQO](https://archive.org/download/Metaseq/Metaseq/SAKANA.MQO)

## Original software

- [Metasequoia 4](https://www.metaseq.net/en/download.html) from the maker: free to use, some features need a paid licence
- [Metasequoia, about 2000 to 2001](https://archive.org/details/Metaseq): shareware for Windows 95 to 2000, unpacked, with its Japanese and English help. Without a serial number it still saves its own format
- [Older versions](https://archive.org/details/metaseq-3d-modeling-tool), one zip file: the free edition 2.3 beta, 2.4 alpha and 3.0 alpha, the shareware 2.1.4 and 3.1.1, and the kits for writing plug-ins for 2.9, 3.0 and 3.1.1

None of the old versions was opened for this page.

## Related formats

None known.

## Technical specification

Lines end with the bytes 0D 0A. A chunk has a name, which can be in large or small letters, and stands on one line, or on many between `{` at the end of the first line and `}` at the start of the last. Chunks can hold other chunks. A chunk with binary data has its size in brackets `[ ]` at the end of the line, and the data follows with the low byte first.

After the two header lines come these chunks:

- `CodePage`: the code of the letters, `utf8` or a number of Windows such as 932
- `IncludeXml`: name of the `.mqx` file
- `Thumbnail`, `Scene`, `BackImage`, `Blob`: the maker's text leaves out their details
- `Material n {`: n lines, one for each material
- `Object "name" {`: one object

**Material:** the name in quotes, then `shader(0 to 4)` (0 classic, 1 constant, 2 Lambert, 3 Phong, 4 Blinn), `vcol` (point colours), `dbls` (seen from both sides), `col(red green blue opacity)`, `dif`, `amb`, `emi`, `spc`, `power` (0 to 100), `reflect`, `refract`, `tex("file")`, `alpha("file")`, `bump("file")`, `proj_type` (0 by the places in the faces, 1 flat, 2 cylinder, 3 ball), `proj_pos`, `proj_scale` and `proj_angle`. Colours and strengths go from 0 to 1. What isn't needed can be missing.

**Object:** `depth` (place in the tree, 0 for the top), `scale`, `rotation` (turn round y, x and z: heading, pitch, bank), `translation`, `patch` (0 none, 1 and 2 splines, 3 Catmull-Clark, 4 OpenSubdiv), `segment`, `visible` (0 or 15), `locking`, `shading` (0 flat, 1 smooth), `facet` (angle for smoothing), `color`, `mirror` (0 no, 1 apart, 2 joined), `mirror_axis` (1 x, 2 y, 4 z), `lathe` (0 no, 3 both sides) and others. Then come the points and faces:

- `vertex n {`: a line with x, y and z for each point
- `BVertex n {`: the same in binary, as a chunk `Vector n [size]` with three floating point numbers of 4 bytes for each point. It was the usual form up to version 2.1 of the program
- `vertexattr {`: more about the points: `uid`, `weit` (weights), and the old `color`
- `face n {`: a line for each face

A face line looks like this:

`4 V(0 1 2 3) M(0) UV(0.0 0.0 1.0 0.0 1.0 1.0 0.0 1.0) COL(...) CRS(...)`

The first number is that of its points, from 2 on. `V` has the point numbers from 0 on, `M` the material from 0 on or −1 for none, `UV` two numbers for each point, `COL` a colour for each point, `CRS` how sharp each edge is. A colour is a whole number with red in the lowest 8 bits, then green, blue and opacity.

## Open questions and notes

- The maker's text names the alpha mapping `alpha(...)` in the pattern of the line and `aplane(...)` in the list below it.
- A file with the chunk `TrialNoise` comes from an unpaid version 1.0. The maker asks programs not to load it.
- The maker warns that the format can change without staying compatible.

## Sources

- [Compare editions](https://www.metaseq.net/en/editions.html)
- [Source of blender-mqo](https://github.com/nutti/blender-mqo/blob/08a09b42e7bc179c17fef08035074054836ef1d5/src/blender_mqo/utils/mqo_file.py)
- [Source of pymeshio](https://pythonhosted.org/pymeshio/pymeshio.mqo-pysrc.html)
- [Files of the shareware version](https://archive.org/details/Metaseq), with [its notes on the unpaid version](https://archive.org/download/Metaseq/Metaseq/Data/English/TRIAL.TXT)
- Date: <https://en.wikipedia.org/wiki/Metasequoia_(software)>
- [Metasequoia file format specification](https://www.metaseq.net/en/format.html)
