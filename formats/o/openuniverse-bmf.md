---
id: openuniverse-bmf
name: "BMF (view3ds and OpenUniverse)"
also_known_as: ["BMF"]
kinds: ["3D model or scene"]
extensions: ["bmf"]
mime_types: []
platforms: ["Windows", "Linux"]
developers: ["David Farrell"]
first_released: "<=2000"
date_basis: "sourced limit: the date of a program that has it, on a cover disc"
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

# BMF (view3ds and OpenUniverse)

BMF is a small binary model format by David Farrell. His program view3ds exported it, and OpenUniverse, a free simulator of the solar system, used it for moons and spacecraft with irregular shapes. It is made for quick loading into OpenGL.

## How to recognise it

There is no fixed mark. The file starts with the number of materials (2 bytes) and the kind of mesh (2 bytes), followed by the length of a texture name, at least 1, and the name.

## Versions and variants

A file has either single triangles ("sparse") or strips of triangles, for all materials alike.

## What opens it

| Program | What it does |
|---|---|
| OpenUniverse | loads both kinds of mesh |
| readbmf.c | example by Paul Bourke; turns files with single triangles into lines of text |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Paul Bourke: BMF file format](https://paulbourke.net/dataformats/bmf_1/)
- [bmf.h](https://paulbourke.net/dataformats/bmf_1/bmf.h) and [loadbmf.cpp](https://paulbourke.net/dataformats/bmf_1/loadbmf.cpp), the author's reader, in the version of OpenUniverse
- [readbmf.c](https://paulbourke.net/dataformats/bmf_1/readbmf.c), a second reader, for the "sparse" kind

## Samples

- The [description](https://paulbourke.net/dataformats/bmf_1/) links models of the two moons of Mars.

## Original software

- [OpenUniverse 1.0 beta 3](https://sourceforge.net/projects/openuniverse/files/openuniverse/1.0beta3/): `oubeta3.exe` for Windows and the source, on the project's own page
- [Datormagazin, cover CD 2/2001](https://archive.org/details/dmz-cd-02-2001): the same version for Windows and Linux, in the folder `linux/OpenUniverse`, with `ouhires.zip`

## Related formats

[BMF0 foot scan (FleetFeet, Volumental)](../v/volumental-bmf.md), [BMF (Dmitry Shkarin)](../b/bmf-dmitry-shkarin.md), [ByteMap font (BMF)](../b/bytemap-font.md) and [BMF font source (Amiga)](../b/bmf-amiga-font-source.md) share only the ending.

## Technical specification

Numbers are little-endian. Floats have 4 bytes.

| Size | Meaning |
|---|---|
| 2 | number of materials |
| 2 | kind of mesh: 0 single triangles, anything else strips |

Then for each material:

| Size | Meaning |
|---|---|
| 2 | length of the texture name with its closing zero byte, at least 1 |
|   | name of a JPEG file, ended by `00`; a single `00` means no texture |
| 16 | ambient colour: red, green, blue, alpha as floats |
| 16 | diffuse colour |
| 16 | specular colour |
| 2 | number of vertices |
| 32 each | vertices: u and v of the texture, normal (x, y, z), position (x, y, z), all floats |

With single triangles there follow a 2-byte count and, for each triangle, three 2-byte numbers of vertices. With strips there follow the number of strips (2 bytes), the length of each strip (2 bytes each), the total number of entries (2 bytes) and the vertex numbers of all strips (2 bytes each).

Vertex numbers count from 0 and hold only for the material they stand in.

## Open questions and notes

- The author's reader makes the texture names lower-case before it opens the files, because the names came from Windows.
- OpenUniverse scales each model to the known radius of the moon, so the unit in the file does not matter to it.
- Which way the corners of a triangle run is not stated.

## Sources

- [Paul Bourke: BMF file format](https://paulbourke.net/dataformats/bmf_1/)
- [bmf.h](https://paulbourke.net/dataformats/bmf_1/bmf.h)
- [loadbmf.cpp](https://paulbourke.net/dataformats/bmf_1/loadbmf.cpp)
- [readbmf.c](https://paulbourke.net/dataformats/bmf_1/readbmf.c)
- Date: the file list of [Datormagazin, cover CD 2/2001](https://archive.org/details/dmz-cd-02-2001) gives 12 December 2000 for OpenUniverse 1.0 beta 3. The format may be older
