---
id: nebula-mesh
name: "Nebula Device mesh"
also_known_as: ["N3D2", "NVX2", "NVX1"]
kinds: ["3D model or scene"]
extensions: ["nvx", "nvx2", "n3d2"]
mime_types: []
platforms: ["Windows"]
developers: ["Radon Labs"]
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
needs: ["samples", "date"]
---

# Nebula Device mesh

3D meshes of The Nebula Device, the open game engine by Radon Labs. Project Nomads is one of the games made with it.

## How to recognise it

The older kind starts with a 32-bit number made of the letters `NVX1`. The reader that was looked at expects the letters in reverse order in the file, that is `1XVN`. For the newer kind no signature was found.

## Versions and variants

| Name | What is known |
|---|---|
| NVX1 | binary, described below |
| `.nvx2` | of The Nebula Device 2, known only from the list of 3D Object Converter |
| `.n3d2` | the same |

## What opens it

| Program | What it does |
|---|---|
| nebula2-assets-extractor (open source, Java) | reads NVX1 and turns it into OBJ or glTF |
| 3D Object Converter (Windows, closed) | reads or writes `.n3d2` and `.nvx2`, by its list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Reader of NVX1](https://raw.githubusercontent.com/vinceh121/nebula2-assets-extractor/e25a9757b06dbc3deb6223ea7970b9fcc4718c9a/src/main/java/me/vinceh121/n2ae/model/NvxFileReader.java)
- [Its list of vertex parts](https://raw.githubusercontent.com/vinceh121/nebula2-assets-extractor/e25a9757b06dbc3deb6223ea7970b9fcc4718c9a/src/main/java/me/vinceh121/n2ae/model/VertexType.java)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)

## Samples

None recorded yet.

## Original software

- [The Nebula Device](https://archive.org/details/tucows_55031_The_Nebula_Device), the free engine, January 2000. Whether it already used these files was not seen. It was not opened for this page.
- [Project Nomads, demo](https://archive.org/details/ProjectNomadsDemo), Windows, 2002, a game made with it. It was not opened for this page.

## Related formats

None known.

## Technical specification

NVX1 is little-endian. The header has seven 32-bit numbers: signature, number of vertices, number of indices, number of edges, parts of a vertex, start of the data, size of the data.

| Bit in the parts | Adds to every vertex |
|---|---|
| 0 | position, 3 floats |
| 1 | normal, 3 floats |
| 2 | colour, 4 bytes |
| 3 to 6 | up to four pairs of texture coordinates, 2 floats each |
| 7 | 4 bone numbers of 16 bits and 4 weights as floats |

After the vertices come the edges with four 16-bit numbers each, and then the triangles with three.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Reader of NVX1](https://raw.githubusercontent.com/vinceh121/nebula2-assets-extractor/e25a9757b06dbc3deb6223ea7970b9fcc4718c9a/src/main/java/me/vinceh121/n2ae/model/NvxFileReader.java)
- [Its list of vertex parts](https://raw.githubusercontent.com/vinceh121/nebula2-assets-extractor/e25a9757b06dbc3deb6223ea7970b9fcc4718c9a/src/main/java/me/vinceh121/n2ae/model/VertexType.java)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
