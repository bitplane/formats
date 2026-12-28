---
id: allods-online-geometry
name: "Allods Online geometry"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["bin"]
mime_types: []
platforms: ["Windows"]
developers: ["Allods Team"]
first_released: "<=2010"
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

# Allods Online geometry

Mesh data of the online game Allods Online. The file holds only the raw corner points, indices and skeleton. How they are to be read stands in the game's database, so the file alone is not enough for every mesh.

## How to recognise it

The whole file is a zlib stream. Unpacked, it is a list of chunks with small numbers as names. The ending is only `.bin`; the names of the files end with `(Geometry)` before it.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| allods-resource-exporter | exports the models of one version of the game |
| Game Extractor | shows the mesh |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Reader in allods-resource-exporter: [geometry.py](https://github.com/enoly/allods-resource-exporter/blob/9348eedcdf5a89b38d95381cdf5d586fb38db949/src/allods_exporter/geometry.py)
- Game Extractor: [Viewer_BIN_AllodsOnline_Geometry.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIN_AllodsOnline_Geometry.java)

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for Allods Online, also in Russian. Of the maker's sites, allods.com and allods.ru did not answer; allods.com is not in the web archive, and the copy of allods.ru of 2010 there did not open.

## Related formats

- [Allods Online texture](../a/allods-online-texture.md): textures of the game

## Technical specification

After unpacking, the file is a list of chunks: a number that says what it is (4 bytes), the length (4 bytes), the data. The low byte comes first.

| Chunk | Contents |
|---|---|
| 0 | corner points |
| 1 | indices of 2 bytes, starting at 0, three for a triangle |
| 2 | skeleton |

A corner point takes 24, 32 or 36 bytes. It begins with the position, 3 floating-point numbers. The rest differs between meshes; Game Extractor takes the next two numbers as texture coordinates.

The exact layout is in the file `Bin/pack.bin` inside the game's `Bin.pak`: a record for each geometry with the sizes of the three chunks, a list of vertex layouts with the bytes per corner point and the offset of each value, the meshes and their materials. A flag there says whether the indices have 4 bytes.

## Open questions and notes

- The texture of a mesh has the same name with `(Texture)` in place of `(Geometry)`.
- The repository of allods-resource-exporter has a file with instructions for AI tools, so parts of it may be written by one. It was made for client 1.1.02.0. Game Extractor, which is older, agrees on the chunks.

## Sources

- Date: <https://en.wikipedia.org/wiki/Allods_Online>
- [geometry.py](https://github.com/enoly/allods-resource-exporter/blob/9348eedcdf5a89b38d95381cdf5d586fb38db949/src/allods_exporter/geometry.py)
- [Viewer_BIN_AllodsOnline_Geometry.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIN_AllodsOnline_Geometry.java)
