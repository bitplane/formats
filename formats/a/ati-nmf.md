---
id: ati-nmf
name: "ATI NormalMapper mesh (NMF)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["nmf"]
mime_types: []
platforms: ["Windows"]
developers: ["ATI"]
first_released: "<=2003"
date_basis: "sourced limit: [forum question](https://community.khronos.org/t/normalmapper-format-specs/41660) of 3 June 2003 about the format"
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

# ATI NormalMapper mesh (NMF)

Triangles for NormalMapper, the tool by ATI that turns the difference between a detailed and a simple model into a normal map.

## How to recognise it

The file starts with `NMF ` (with a space), and `TRIS` follows at offset 8.

## Versions and variants

- older files, which NMFConvert turns into the new kind

## What opens it

| Program | What it does |
|---|---|
| [NormalMapper](https://github.com/mojocorp/ATINormalMapper/tree/f1ce3f27ae1161e5303dd50b18bc8c0a3d68dfcc) with NMFView and NMFConvert (source on GitHub) | reads, shows and converts the files |
| [exporters](https://github.com/mojocorp/ATINormalMapper/tree/f1ce3f27ae1161e5303dd50b18bc8c0a3d68dfcc) for Maya 4.0, 4.5 and 5.0 and for 3ds Max 3.1, 4.0 and 5.x | write them |

## Documentation

- [NmFileIO.cpp](https://github.com/mojocorp/ATINormalMapper/blob/f1ce3f27ae1161e5303dd50b18bc8c0a3d68dfcc/Common/NmFileIO.cpp): the reader
- [NmFileIO.h](https://github.com/mojocorp/ATINormalMapper/blob/f1ce3f27ae1161e5303dd50b18bc8c0a3d68dfcc/Common/NmFileIO.h): the parts of the file

## Samples

- `CarHigh.nmf`, `CarLow.nmf`, `AddedBumpH.nmf` and `AddedBumpL.nmf` in the folder `data` of the [source](https://github.com/mojocorp/ATINormalMapper/tree/f1ce3f27ae1161e5303dd50b18bc8c0a3d68dfcc)

## Original software

- [ATI NormalMapper](https://github.com/mojocorp/ATINormalMapper/tree/f1ce3f27ae1161e5303dd50b18bc8c0a3d68dfcc), a copy of the source

## Related formats

- [ArcGIS Explorer map (NMF, NMC)](../a/arcgis-explorer-map.md): another `.nmf`

## Technical specification

The file is made of parts, each with a 4-character name and a 32-bit size. The first part `NMF ` covers the whole file. The part `TRIS` holds the number of triangles (32 bits) and 96 bytes for each triangle: three places, three normals and three places on the texture, all as 32-bit floating-point numbers.

## Open questions and notes

None recorded yet.

## Sources

- [NmFileIO.cpp](https://github.com/mojocorp/ATINormalMapper/blob/f1ce3f27ae1161e5303dd50b18bc8c0a3d68dfcc/Common/NmFileIO.cpp)
- [NmFileIO.h](https://github.com/mojocorp/ATINormalMapper/blob/f1ce3f27ae1161e5303dd50b18bc8c0a3d68dfcc/Common/NmFileIO.h)
