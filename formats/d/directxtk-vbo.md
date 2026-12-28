---
id: directxtk-vbo
name: "Vertex buffer object (Windows 8 sample)"
also_known_as: ["DirectXTK VBO"]
kinds: ["3D model or scene"]
extensions: ["vbo"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "2012"
date_basis: "sourced: the sample that brought it was for Windows 8.0"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# Vertex buffer object (Windows 8 sample)

A very simple binary format for one 3D mesh, from a sample by Microsoft for Windows 8. The DirectX Tool Kit still reads it.

## How to recognise it

There is no signature. The size gives a test: 8 bytes, plus 32 for each vertex and 2 for each index. The two counts are at the start.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| DirectX Tool Kit (open source) | reads it |
| meshconvert, a sample of DirectXMesh (open source) | writes it |
| 3D Object Converter (Windows, closed) | reads it, by its list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [vbo.h](https://github.com/microsoft/DirectXTK/blob/4b9cc47668a2a441850327d123c57e9858e60814/Src/vbo.h) in the DirectX Tool Kit, which holds the whole layout
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)

## Samples

None recorded yet.

## Original software

- [DirectX Tool Kit](https://github.com/microsoft/DirectXTK/tree/4b9cc47668a2a441850327d123c57e9858e60814), by Microsoft, as source

## Related formats

None known.

## Technical specification

| Offset | Type | Content |
|---|---|---|
| 0 | 32 bits | number of vertices |
| 4 | 32 bits | number of indices |
| 8 | 32 bytes each | vertices: position (3 floats), normal (3 floats), texture coordinates (2 floats) |
| after them | 16 bits each | indices |

## Open questions and notes

None recorded yet.

## Sources

- [vbo.h](https://github.com/microsoft/DirectXTK/blob/4b9cc47668a2a441850327d123c57e9858e60814/Src/vbo.h)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
