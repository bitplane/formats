---
id: form-z-project
name: "form·Z project"
also_known_as: ["formZ", "form-Z"]
kinds: ["3D model or scene"]
extensions: ["fmz", "fml"]
mime_types: []
platforms: ["Classic Mac OS", "Windows"]
developers: ["auto·des·sys"]
first_released: "1991"
date_basis: "release of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: []
---

# form·Z project

3D models from form·Z, a solid modeller for the Macintosh, used by architects and designers. A project holds solids and surfaces made of flat faces, with groups, layers, materials and views. Libraries of symbols are a second kind of file, built from the same tables.

## How to recognise it

A library begins with `00 00 00 02` and the text `form`, the byte A5, `Z Library version 2`. A5 is the dot in the name, but in Mac Roman it is a round bullet.

A project has no clear mark. The four samples begin with `FF 1F FF 17 FF 1A FF 50`, and have `00 04 00 20` at offset 70. They have no extension.

## Versions and variants

| Seen in | Difference |
|---|---|
| Newer projects, with 2 at offset 64 | corners are 8-byte floats |
| Older projects, with 1 at offset 64 | corners are 12-byte floats, and the first entry of the corner table is unused |
| `.fmz` and `.fml` files of version 9 (2019) | version 8 can't read them, says Wikipedia |
| Libraries, version 2 | the same tables, one set after another for each symbol |

## What opens it

form·Z. No open reader was found.

## Documentation

- [Manual of form·Z Free 8](https://archive.org/details/form-z-free-8): a much later version of the program. It gives `.fmz` as the extension of its projects and says nothing about the layout

## Samples

- Four projects and five libraries in the form·Z folder of [Nikkei MAC CD volume 5](https://discmaster.textfiles.com/browse/10373/) (1995) on DiscMaster

## Original software

- A demo of the Japanese version in the same folder

## Related formats

None known.

## Technical specification

No description was found. This was worked out from the samples. The four projects have 64 objects. All were read and drawn, and they look right. The links between the edges are right in all of them. In three projects the section with the objects was read to its last byte. The program was not run or taken apart.

Numbers have the high byte first.

### Sections of a project

A list of sections starts at offset 74. Each entry is 8 bytes: a kind, a count and an offset. It ends with the kind FFFF.

| Kind | Contents |
|---|---|
| 1 | groups, as a tree. The names are after the numbers, from `Group Root` on |
| 2 | objects |
| 8 | layers, 66 bytes each, with the name first, and 8 more bytes at the end |
| 10 hex | materials |

The others hold window settings, views and the like, and were not read.

### Packed tables

Most data is in tables with a header of 14 bytes:

| Offset | Size | Contents |
|---|---|---|
| 0 | 2 | 1 packed, 0 not packed |
| 2 | 4 | size of one record |
| 6 | 4 | size of all records in bytes |
| 10 | 4 | size in the file |

To unpack, first undo PackBits, as in MacPaint. The bytes are then sorted by their place in the record: first byte 0 of every record, then byte 1 of every record, and so on. Put them back together. A table that isn't packed is in normal order.

### Objects

The section begins with a 4-byte count. Each object has a header of 50 bytes, then its tables, then a 2-byte number. If that isn't 0, data on how the object was made follows. It was only seen on a bowl in the older project, with what look like the control points of smooth surfaces.

| Header offset | Size | Contents |
|---|---|---|
| 0 | 4 | number of the object, from 1 |
| 4 | 4 × 4 | last index of the faces, outlines, edges and corners |
| 20 | 2 | probably the tool it was made with. 212 is on turned shapes |
| 28 | 2 | its layer, counted from 0. The names of layers and objects agree on this in one project |
| 34 | 12 | last byte of the attributes, and last index of two lists of them |

| Table | Record | Contents |
|---|---|---|
| Faces | 12 | first outline, attribute, flags |
| Outlines | 20 | first edge, and the number of the face in the last 4 bytes |
| Edges | 24 | corner it starts from, a number, the same edge on the next face, edge before, edge after, outline |
| Corners | 24 or 36 | x, y and z, with z going up |
| Attribute list | 12 | number of an attribute, and the entries before and after in a ring |
| Attributes | 10 | times used, kind, offset in the next table |
| Attribute data | 1 | bytes |

All indices are 4 bytes and count from 0, but the attribute of a face counts from 1, and 0 there means none. The ring for the whole object starts at entry 0. Some objects have no last table, or none of the last three. An edge at the rim of an open surface has FFFFFFFF for its neighbour. In the libraries, open lines have it for the next edge too.

The 12-byte floats are those of the 68881: sign and exponent in 2 bytes, 2 unused bytes, then 8 bytes with the leading 1 written out.

### Attributes

| Kind | Contents |
|---|---|
| -1 | name, 32 bytes |
| -4 | material, 2 bytes, counted from 1 in the order of the file |
| -11 | how a texture is placed |
| -13 | decals |

They can be on an object or on one face. A decal is a picture laid over part of a surface. The entry has their number, and for each a name such as `graphiti`, a place, an angle, a size and a material. Several can lie over each other.

### Materials

A material is a packed table of one record of 8,772 bytes. It starts with the numbers of the materials before and after it, then a name of 32 bytes. At offset 38 is a preview of 64 by 64 pixels, 2 bytes each, with 5 bits for red, green and blue. The settings after that were not worked out. The middle of the preview gives a fair colour.

### Libraries

Each symbol has a name, a comment of the kind `Creation time : …` and a preview, and then its objects in the tables above. In the four libraries of furniture 1,450 objects were found this way. The names come a second time at the end, without objects. The trees use other tables and were not read.

## Open questions and notes

- Settings of materials, lights and views, and the recipe of an object

## Sources

- Layout: worked out for this page from the samples on DiscMaster, December 2026
- [Manual of form·Z Free 8](https://archive.org/details/form-z-free-8)
- [Wikipedia: form·Z](https://en.wikipedia.org/wiki/Form-Z): Windows, the ending `.fml` and version 9
