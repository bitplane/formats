---
id: xnalara-mesh
name: "XNALara model"
also_known_as: ["XNALara Mesh", "XPS", "Generic Item", "mesh.ascii"]
kinds: ["3D model or scene"]
extensions: ["mesh", "ascii", "xps"]
mime_types: []
platforms: ["Windows"]
developers: ["XNAaraL"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "date", "developer"]
---

# XNALara model

XNALara is a program for posing figures from games and taking pictures of them. The models exist in a binary form (`.mesh`), a text form (`.mesh.ascii`) and, for the later program XPS by XNAaraL, a binary form with a header (`.xps`).

## How to recognise it

A file of XPS starts with the 32-bit number 323232 (`A0 EE 04 00`). The word `XNAaraL` follows after the version. The older binary form has no mark: it starts with the number of bones.

## Versions and variants

| Form | What is different |
|---|---|
| `.mesh.ascii` | text; no tangents |
| `.mesh` | binary; a tangent for each layer of texture coordinates, four bones for each vertex |
| `.xps`, version 1 and 2 | header in front; tangents only up to version 2.12 |
| `.xps`, version 3 | no tangents; each vertex says how many bones it has |

3D Object Converter also writes a "Generic Item" for XNA Posing Studio: a Wavefront OBJ file with its `.mtl`, and an `.arl` file next to them. By its list this form can hold bones and weights.

## What opens it

| Program | What it does |
|---|---|
| XNALara and XPS | the original programs, for Windows |
| XNALaraMesh | add-on for Blender, reads and writes all three forms |
| GLLara | posing program for macOS, reads all three forms |
| 3D Object Converter (Windows, closed) | reads `.xps`, by its [list of formats](http://3dconverter.synology.me/3doc/formats-f.html); since version 7.0 of February 2019 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The author of GLLara has written down the layout, found by himself: [XNALara model file format](https://github.com/cochrane/GLLara/blob/769db2e544ebaa711e43443c34234b54ef6e31cd/Documentation/XNALara%20Model%20File%20Format.md).
- The add-on for Blender: [reader for the binary forms](https://github.com/johnzero7/XNALaraMesh/blob/8d01dadec08ccda9558c3faf292fc214dfcd8102/read_bin_xps.py), [writer](https://github.com/johnzero7/XNALaraMesh/blob/8d01dadec08ccda9558c3faf292fc214dfcd8102/write_bin_xps.py), [reader for the text form](https://github.com/johnzero7/XNALaraMesh/blob/8d01dadec08ccda9558c3faf292fc214dfcd8102/read_ascii_xps.py) and [rules for the versions](https://github.com/johnzero7/XNALaraMesh/blob/8d01dadec08ccda9558c3faf292fc214dfcd8102/bin_ops.py).

## Samples

None recorded yet.

## Original software

- The source code of XNALara is kept by its author at [SourceForge](https://sourceforge.net/projects/xnalara/).
- [GLLara](https://github.com/cochrane/GLLara/blob/769db2e544ebaa711e43443c34234b54ef6e31cd/Readme.md) for macOS is open source.

## Related formats

- [XNALara pose](../x/xnalara-pose.md) and [XNALara scene](../x/xnalara-scene.md): other files of the same program

## Technical specification

Numbers are stored low byte first, floats have 32 bits, and counting starts at 0. A string has its length in front: seven bits in the first byte, and if the top bit is set, seven higher bits in the next byte.

### Header of XPS files

| Size | Meaning |
|---|---|
| 4 | 323232 |
| 2 | major version |
| 2 | minor version |
| string | `XNAaraL` |
| 4 | length of the settings in units of four bytes |
| string | name of the computer |
| string | name of the user |
| string | names of files |
| ... | settings |

In the later versions the settings start with a 32-bit check value and a 32-bit number of entries. Each entry has three 32-bit values: kind, count and a further number. Kind 1 is a pose in text form, filled up to a multiple of four bytes. Kind 2 is a list of pairs of switch and value:

| Switch | Meaning |
|---|---|
| 0 | faces are not drawn from behind |
| 1 | the same, always forced |
| 2 | the model casts a shadow |
| 3, 4, 5 | the red, green and blue channel of normal maps is turned round (1) or not (0) |
| 6 | gloss |
| 7 | the bones have directions |

### Bones and meshes

The rest is the same in all binary files. First comes the 32-bit number of bones; each is a string with the name, the 16-bit number of the parent (-1 for none) and three floats with the position in the model, not relative to the parent. Then comes the 32-bit number of meshes:

| Size | Meaning |
|---|---|
| string | name; it also carries the rules for drawing, see below |
| 4 | number of layers of texture coordinates |
| 4 | number of textures; each has a string with the file name and a 32-bit layer |
| 4 | number of vertices |
| ... | vertices |
| 4 | number of triangles |
| 12 each | three 32-bit vertex numbers |

One vertex:

| Size | Meaning |
|---|---|
| 12 | position |
| 12 | normal |
| 4 | colour: red, green, blue, opacity |
| 8 for each layer | texture coordinates |
| 16 for each layer | tangent; in the older form and in XPS files up to version 2.12, directly after the texture coordinates of the same layer |
| 2 | number of bones, only in XPS files of version 3, otherwise always four |
| 2 for each bone | number of the bone |
| 4 for each bone | weight (float) |

The last three parts are missing if the model has no bones.

### Text form

The text form has the same values in the same order, one string, number or group of numbers to a line, without tangents. A file starts with the number of bones; each bone takes three lines.

### Names of meshes

The name of a mesh starts with a number, the render group, followed by an underscore. The group decides which textures are expected in which order (colour, light map, normal map and so on) and whether the mesh is transparent. The numbers after the name are values for the shader, such as the strength of the gloss.

## Open questions and notes

- The two sources differ on when tangents are missing. GLLara leaves them out from major version 2 on; the add-on for Blender expects them up to version 2.12.
- GLLara's text calls the number before the vertex numbers the number of elements. Its code, like the add-on, reads three vertex numbers for each, so it counts triangles.
- The two sources give a different order for models with several layers of texture coordinates: the add-on reads texture coordinates and tangent layer by layer, GLLara's text has all texture coordinates first and then all tangents.
- The project page of XNALara gives its author only by an account name. Discussions in the Tomb Raider Forums could not be read, because the site refuses automated readers.
- The year of the first release of XNALara was not found in a source that could be opened. The project page was registered at the end of 2010.
- Still to find: developer of XNALara

## Sources

- [XNALara model file format](https://github.com/cochrane/GLLara/blob/769db2e544ebaa711e43443c34234b54ef6e31cd/Documentation/XNALara%20Model%20File%20Format.md)
- [reader for the binary forms](https://github.com/johnzero7/XNALaraMesh/blob/8d01dadec08ccda9558c3faf292fc214dfcd8102/read_bin_xps.py)
- [writer](https://github.com/johnzero7/XNALaraMesh/blob/8d01dadec08ccda9558c3faf292fc214dfcd8102/write_bin_xps.py)
- [reader for the text form](https://github.com/johnzero7/XNALaraMesh/blob/8d01dadec08ccda9558c3faf292fc214dfcd8102/read_ascii_xps.py)
- [rules for the versions](https://github.com/johnzero7/XNALaraMesh/blob/8d01dadec08ccda9558c3faf292fc214dfcd8102/bin_ops.py)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)
