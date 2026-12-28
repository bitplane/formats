---
id: openflight
name: "OpenFlight scene"
also_known_as: ["Flight", "MultiGen Flight", "FLT"]
kinds: ["3D model or scene"]
extensions: ["flt"]
mime_types: ["model/flt"]
platforms: []
developers: ["Software Systems", "MultiGen", "MultiGen-Paradigm", "Presagis"]
first_released: "1988"
date_basis: "Wikipedia's history of the format"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# OpenFlight scene

OpenFlight describes whole scenes for flight simulators and other visual simulation: terrain, buildings, vehicles and their moving parts. Software Systems made it for its modelling program MultiGen, and it became a common exchange format between simulators of different makers. A file is a tree of groups, objects and faces, stored as a flat run of records with "push" and "pop" records between them.

## How to recognise it

There is no text signature. The first record is the header: the big-endian 16-bit number 1 (bytes `00 01`), then the record's length, an eight-character name (usually `db`) and at offset 12 the format version as a 32-bit number, for instance 1570 for version 15.7. Versions up to 14.1 store the plain numbers 11 to 14 there.

## Versions and variants

| Version number in the file | Version |
|---|---|
| 11 to 14 | Versions 11 to 14.1; versions 11 and 12 have whole-number coordinates |
| 1420 | 14.2 |
| 1510 to 1580 | 15.1 to 15.8 |
| 1600, 1610 and later | 16.0, 16.1 and later |

Wikipedia's history names 16.8 of December 2021 as the last version. Old records were replaced, not dropped: level of detail is record 3 in old files and 73 in newer ones, the vertex palette (67 to 71) took the place of the records 7 to 9 inside each face.

## What opens it

| Program | What it does |
|---|---|
| OpenSceneGraph | reads versions 11 to 16.1 and writes 15.7, 15.8 and 16.1 |
| Blender 2.49 | an add-on script read and wrote it; later versions do not have it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OGC, OpenFlight Scene Description Database Specification](https://www.ogc.org/standards/openflight-scene/), the official and free publication of version 16.0; the document itself could not be opened for this page, because the site hands out a page that needs a browser
- [OpenSceneGraph's reader](https://github.com/openscenegraph/OpenSceneGraph/tree/8cead3e3340e521726127e1c7aa802c1a37b6214/src/osgPlugins/OpenFlight), which this page follows
- [Blender 2.49's import script](https://github.com/blender/blender/blob/00f3356d5f4c1705829a959961e4812d7c9a7821/release/scripts/flt_import.py) and [its table of records](https://github.com/blender/blender/blob/00f3356d5f4c1705829a959961e4812d7c9a7821/release/scripts/flt_properties.py), an independent reader

## Samples

None recorded yet.

## Original software

Not found. The format comes from the modelling programs of MultiGen, such as ModelGen and Creator. The titles on archive.org gave no copy that could be linked here. The web archive's list for multigen.com has no program, the list for multigen-paradigm.com could not be read, and the site of the later owner, presagis.com, could not be reached.

## Related formats

None known.

## Technical specification

All numbers are big-endian. Every record begins with four bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | Record type |
| 2 | 2 | Length of the record in bytes, these four included |

**Record types**

| Type | Record |
|---|---|
| 1 | Header |
| 2 | Group |
| 4 | Object |
| 5 | Face (polygon) |
| 10, 11 | Push and pop: the records in between are children of the record before the push |
| 14 | Degree of freedom: a part that turns or slides |
| 19, 20 | Push and pop of subfaces, faces lying on top of another face |
| 21, 22 | Push and pop of extension data |
| 23 | Continuation of the record before |
| 31 | Comment |
| 32 | Colour palette |
| 33 | Long name |
| 49 | Matrix |
| 52, 53 | Multitexture and its texture coordinates |
| 60 to 62 | Replicate, instance reference, instance definition |
| 63 | External reference to another file |
| 64 | Texture palette |
| 67 | Vertex palette |
| 68 to 71 | Vertices, see below |
| 72 | Vertex list of a face |
| 73 | Level of detail |
| 74, 105 to 109 | Bounding volumes |
| 84 to 86 | Mesh, its own vertices, its strips and fans |
| 89 | Vertex list with a second position for morphing |
| 94 | General matrix |
| 95 | Text |
| 96 | Switch |
| 101, 102 | Light source and its palette |
| 111, 128 to 131 | Light points and their palettes |
| 113 | Material palette (66 in old files) |
| 133 | Shader palette |

A record cannot be longer than 65,535 bytes; what does not fit goes on in records of type 23, whose contents are simply joined to it.

**Header**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 1 |
| 2 | 2 | Length |
| 4 | 8 | Name |
| 12 | 4 | Format version |
| 16 | 4 | Edit revision |
| 20 | 32 | Date and time of the last change, text |
| 52 | 2 ×4 | Next free numbers for groups, levels of detail, objects and faces |
| 60 | 2 | Unit multiplier; in version 12 and earlier coordinates are multiplied by it, or divided if it is negative |
| 62 | 1 | Unit of the coordinates: 0 metres, 1 kilometres, 4 feet, 5 inches, 8 nautical miles |
| 63 | 1 | 1 = new textured faces are white |
| 64 | 4 | Flags; highest bit: save vertex normals, second: colours are packed values |
| 68 | 24 | Reserved |
| 92 | 4 | Map projection |
| 96 | 28 | Reserved |
| 124 | 2 | Next free number for moving parts |
| 126 | 2 | Way of storing vertices, 1 = double precision |
| 128 | 4 | Origin of the database, 100 = OpenFlight |
| 132 | 8 ×2 | Position of the south-west corner, x and y |
| 148 | 8 ×2 | Offsets of the coordinates, x and y |

More free numbers, the corners in degrees of latitude and longitude, the projection's values and the ellipsoid follow.

**Vertices.** The vertex palette (67) holds the size of the whole palette as a 32-bit number, itself and all vertex records after it included. The vertex records follow directly. All begin alike:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 68 = colour, 69 = colour and normal, 70 = colour, normal and texture coordinates, 71 = colour and texture coordinates |
| 2 | 2 | Length |
| 4 | 2 | Number of the colour's name |
| 6 | 2 | Flags |
| 8 | 8 ×3 | Position, 64-bit numbers |

Then come the normal (three 32-bit floats) and the texture coordinates (two), if the type has them, then the colour as four bytes in the order alpha, blue, green, red, and the colour's number in the palette (4 bytes). A face's vertex list (72) is a row of 32-bit numbers. Each is the distance in bytes of a vertex record from the start of the palette record, so the first vertex has the number 8.

**Face**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 5 |
| 2 | 2 | Length |
| 4 | 8 | Name |
| 12 | 4 | Infrared colour |
| 16 | 2 | Priority |
| 18 | 1 | Drawing: 0 one side only, 1 both sides, 2 closed wire frame, 3 open wire frame, 4 wire frame in the second colour around it, 8 to 10 lights that shine in all, one or two directions |
| 19 | 1 | 1 = textured face is white |
| 20 | 2 ×2 | Numbers of the names of the first and second colour |
| 24 | 1 | Reserved |
| 25 | 1 | 0 fixed, 1 fixed with transparency, 2 turns about an axis towards the viewer, 4 turns about a point |
| 26 | 2 | Detail texture, -1 = none |
| 28 | 2 | Texture, -1 = none |
| 30 | 2 | Material, -1 = none |
| 32 | 2 ×2 | Codes for the kind of surface and feature |
| 36 | 4 | Infrared material |
| 40 | 2 | Transparency, 0 = solid, 65,535 = clear |
| 42 | 1 | Control of the levels of detail |
| 43 | 1 | Line style |
| 44 | 4 | Flags, counted from the highest bit: terrain, no colour, no second colour, packed colour, footprint, hidden, roofline |
| 48 | 1 | Light: 0 face colour, 1 vertex colours, 2 and 3 the same with lighting |
| 49 | 7 | Reserved |
| 56 | 4 ×2 | First and second colour as alpha, blue, green, red |
| 64 | 2 | Texture mapping |
| 66 | 2 | Reserved |
| 68 | 4 ×2 | Numbers of the first and second colour in the palette, -1 = none |
| 76 | 2 | Reserved |
| 78 | 2 | Shader |

**Colour palette.** 128 reserved bytes, then up to 1,024 colours of four bytes: alpha, blue, green, red (512 before version 15.1). Version 13 and earlier have 88 colours with 16 bits for each of red, green and blue.

**Matrix.** Sixteen 32-bit floats. Points are rows multiplied from the left, so the shift stands in the last four numbers. The record belongs to the group, object or face before it.

## Open questions and notes

- The Z axis points up; both readers take the coordinates over unchanged into programs that have Z up.
- OpenSceneGraph knows old files in which a "pop" record was written with its bytes swapped, `0B 00`, and accepts them.
- Textures are ordinary image files beside the scene, each often with a second file ending in `.attr` that holds its settings.
- The order of a face's corners was not checked against the official text.

## Sources

- [Wikipedia, "OpenFlight"](https://en.wikipedia.org/wiki/OpenFlight)
- [OGC, OpenFlight Scene Description Database Specification](https://www.ogc.org/standards/openflight-scene/)
- [OpenSceneGraph's reader](https://github.com/openscenegraph/OpenSceneGraph/tree/8cead3e3340e521726127e1c7aa802c1a37b6214/src/osgPlugins/OpenFlight)
- [Blender 2.49's import script](https://github.com/blender/blender/blob/00f3356d5f4c1705829a959961e4812d7c9a7821/release/scripts/flt_import.py)
- [its table of records](https://github.com/blender/blender/blob/00f3356d5f4c1705829a959961e4812d7c9a7821/release/scripts/flt_properties.py)
