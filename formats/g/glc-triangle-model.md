---
id: glc-triangle-model
name: "GLC triangle model"
also_known_as: ["GLC"]
kinds: ["3D model or scene"]
extensions: ["glc"]
mime_types: []
platforms: []
developers: ["Ivan Logan"]
first_released: "1995"
date_basis: "sourced: the date under the description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["samples", "original software"]
---

# GLC triangle model

A list of triangles with a normal for each corner, as text. It belongs to `dxfconv`, a program that converts DXF drawings. The description is from the text that came with that program, and Ivan Logan signed it.

## How to recognise it

There is no mark. The first line is the name of the object, the second a whole number, the third has three numbers, the fourth three whole numbers up to 255.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| 3D Converter | the author of this closed program lists the format as one that it reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Ivan Logan: note on the GLC format, from the text that came with dxfconv](http://www.martinreddy.net/gfx/3d/GLC.spec)
- [3D Converter: list of formats](http://3dconverter.synology.me/3doc/formats-f.html)

No second description was found.

## Samples

None recorded yet.

## Original software

`dxfconv` was given out as `dxfconv.tar`. No copy was found.

## Related formats

- [MSX2 GL / SH](../m/msx2-gl-sh.md): an unrelated format with the same ending

## Technical specification

1. name of the object
2. number of triangles
3. origin of the object in the world: x, y, z
4. colour: red, green, blue
5. for each triangle three pairs of lines: the normal, then the position of a corner

There are no lists of shared points. The numbers of a line have spaces between them in the example.

## Open questions and notes

The description writes commas after the numbers, but its example has none.

It is dated 8/3/95. Whether that is March or August isn't clear; the author was at a British university.

## Sources

- [Ivan Logan: note on the GLC format, from the text that came with dxfconv](http://www.martinreddy.net/gfx/3d/GLC.spec)
- [3D Converter: list of formats](http://3dconverter.synology.me/3doc/formats-f.html)
