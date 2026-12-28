---
id: alternativa3d-a3d
name: "Alternativa3D model (A3D)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["a3d"]
mime_types: []
platforms: ["Flash"]
developers: ["AlternativaPlatform"]
first_released: "<=2012"
date_basis: "sourced limit: the Blender add-on that reads the files was begun in March 2012"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Alternativa3D model (A3D)

The model format of Alternativa3D, a 3D library for Adobe Flash by AlternativaPlatform. A file holds meshes, materials, texture names, bones, lights, cameras and movement.

## How to recognise it

There is no mark. Files of version 1 begin with a zero byte. In later files the top bits of the first byte tell the length and the packing of what follows, and the unpacked data has the version number after a row of bits, see below.

## Versions and variants

| Version | What is known |
|---|---|
| 1.0 | begins with a zero byte, not packed; geometry inside the lists |
| 2.0, 2.4, 2.5 | packed with zlib as a rule; more kinds of objects |
| 2.6 | corner points as floating-point numbers of 2 bytes |

## What opens it

| Program | What it does |
|---|---|
| Alternativa3D tools | add-on for Blender by David E. Jones, reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The add-on: [io_alternativa3d_tools.py](https://github.com/davidejones/alternativa3d_tools/blob/8aa461f1e647bc057284dfc2565151b4c4abb381/io_alternativa3d_tools.py)
- About it: [README.md](https://github.com/davidejones/alternativa3d_tools/blob/8aa461f1e647bc057284dfc2565151b4c4abb381/README.md)

## Samples

None recorded yet.

## Original software

- The maker's plug-in for Autodesk 3ds Max, for the versions [2010](https://web.archive.org/web/20120715195414/http://alternativaplatform.com/public/plugins_3dsmax2010.zip), [2011](https://web.archive.org/web/20121031115105/http://alternativaplatform.com/public/plugins_3dsmax2011.zip) and [2012](https://web.archive.org/web/20121031114945/http://alternativaplatform.com/public/plugins_3dsmax2012.zip), saved in 2012
- [Alternativa3D](https://github.com/AlternativaPlatform/Alternativa3D/tree/91927dff32ef131c30a0b48fc44187bc91a639fd), the library itself, with source code. Its front page leads to the plug-ins

The plug-ins were not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the high byte first, except in the lists of corner points and triangles, which have the low byte first.

**Wrapper, from version 2**

| First byte | Meaning |
|---|---|
| top bit 0 | two bytes. The next bit says that the data is packed with zlib; the other 14 bits are the length |
| top bit 1 | four bytes. The other 31 bits are the length; the data is packed |

**The row of bits for missing values.** The unpacked data begins with it. It has one bit, from the top, for each value that may be missing, in the order in which the values are read: 1 means missing, 0 means present. Its own length is coded in the first byte:

| First byte (binary) | Length of the row |
|---|---|
| `0nn.....` | the 5 low bits, and n more bytes (0 to 3) |
| `10nnnnnn` | n bytes follow |
| `11nnnnnn` | n and the next 2 bytes together are the number of bytes |

Then come the version, two numbers of 2 bytes, and the lists.

**Length of a list or text**

| First byte (binary) | Length |
|---|---|
| `0.......` | 7 bits |
| `10......` | 14 bits, with 1 more byte |
| `11......` | 22 bits, with 2 more bytes |

**Lists in version 2,** in this order, each of which may be missing: ambient lights, animation clips, animation tracks, boxes, cube maps, decals, lights from one direction, images, triangle lists, joints, maps, materials, meshes, objects, point lights, skins, spot lights, sprites, corner lists, layers, cameras, levels of detail.

- **Triangle list:** a list of 2-byte numbers (its length counts bytes), a number to refer to it, the count.
- **Corner list:** a list with the kinds of values (4 bytes each), a list of numbers (length in bytes), a number to refer to it, and the count of points in 2 bytes. Kinds: 0 position, 1 normal (3 numbers each), 2 tangent (4), 3 joints (4: joint, weight, joint, weight), 4 place in the texture (2).
- **Mesh:** box (may be missing), number of the object (8 bytes), number of the triangle list, name, parent (both may be missing), surfaces, a transformation of 12 numbers row by row (may be missing), numbers of the corner lists, 1 byte for visible.
- **Surface:** first index, material (may be missing), number of triangles.
- **Material:** numbers of the maps for colour, gloss, light, normal, opacity, reflection and highlights. A map has a channel and the number of an image; an image has the name of a file.
- **Track:** the name of an object and keys, each a time and 12 numbers.

**Version 1** has the lists boxes, geometries, images, maps, materials and objects. A geometry has its triangle list and corner lists inside. Its kinds are 0 position, 1 normal, 2 tangent, 3 binormal, 4 colour, 5 place in the texture, 6 free.

## Open questions and notes

- The meaning of the first bytes of version 1 after the zero is not explained by the add-on; its row of bits begins at offset 4.
- The layout here comes from one reader only. Two short searches on GitHub gave no second one.

## Sources

- [io_alternativa3d_tools.py](https://github.com/davidejones/alternativa3d_tools/blob/8aa461f1e647bc057284dfc2565151b4c4abb381/io_alternativa3d_tools.py)
- [README.md](https://github.com/davidejones/alternativa3d_tools/blob/8aa461f1e647bc057284dfc2565151b4c4abb381/README.md)
