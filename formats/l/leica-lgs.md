---
id: leica-lgs
name: "Leica project file (LGS, LGSx)"
also_known_as: ["Leica Project File", "LGSx"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["lgs", "lgsx"]
mime_types: []
platforms: ["Windows"]
developers: ["Leica Geosystems"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["second reader", "samples", "specification"]
---

# Leica project file (LGS, LGSx)

A file with a whole laser-scan project in one piece: all points and the place of each scanner. It is a container with named entries.

## How to recognise it

The file begins with `wild::geosystems`. In the last 32 bytes stands `Leica Project File ` and then `*` for LGS or `X` for LGSx.

## Versions and variants

- **LGS**, the older form: the points are an octree and the section is masked.
- **LGSx**, the newer form: the points lie in blocks with Zstandard compression.
- In LGSx there are two forms of blocks: those of version 22 with full precision, and others with 10 bits per axis.

## What opens it

| Program | What it does |
|---|---|
| [PclIO](https://github.com/IOExtend/PclIO/blob/99248213603a7bd9142be18a091b28da5cab190f/src/PclIO/Formats/Leica/LgsxDocument.cs) (C#, partly AI-written) | reads the points of both, not the pictures; found out from files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [LgsxDocument.cs](https://github.com/IOExtend/PclIO/blob/99248213603a7bd9142be18a091b28da5cab190f/src/PclIO/Formats/Leica/LgsxDocument.cs) and [LegacyLgsScan.cs](https://github.com/IOExtend/PclIO/blob/99248213603a7bd9142be18a091b28da5cab190f/src/PclIO/Formats/Leica/LegacyLgsScan.cs)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Leica Cyclone point clouds (PTS, PTX, PTG)](../l/leica-pts-ptx.md), the text forms for points by the same maker
- [E57 image blob](../e/e57-image-blob.md), pictures in the open exchange form
- [FARO FLS laser scan](../f/faro-fls.md) and [Zoller + Fröhlich scan (ZFS)](../z/zoller-froehlich-zfs.md), scans of other makers

## Technical specification

Numbers have the low byte first.

### Container

The file ends with a tail of 32 bytes: `Leica Project File ` (19 bytes), the kind (1 byte), 4 unread bytes and the offset of the list of entries in 64 bits. Not far before it the id of the project and the version of the program stand as text.

The list has the number of entries in 32 bits and then a 64-bit offset for each. At each offset:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 10 | not read |
| 10 | 2 | length of the name |
| 12 | n | name |
| 12 + n | 1 | not read |
| 13 + n | 8 | offset of the data in the file |
| 21 + n | 8 | length of the data |

`PointCloud` holds the points of all scanners. A name that begins with `SETUP-` belongs to a scanner; its id is the part after the last hyphen.

### Scanner in LGSx

| Size | Meaning |
|---|---|
| 24 | place of the scanner: x, y, z as 64-bit floats |
| 24 | smallest x, y, z of its points |
| 24 | largest x, y, z |
| 8 | where its blocks begin in the file |
| 8 | their length in bytes |
| 8 | number of its points |

### Points in LGSx

The data begin with `mMPK`. At 0x20 stands the distance from there to the first block (32 bits), at 0x28 the number of points (64 bits; 0 when not stored). The blocks follow one another. After the last one can come a JSON text that describes the tree.

| Offset in block | Size | Meaning |
|---|---|---|
| 0 | 4 | `APRN` |
| 4 | 4 | length of the block with this head |
| 12 | 4 | version |
| 20 | 8 | number of points (version 22) |
| 0x3C | 24 | step in x, y, z as 64-bit floats |
| 0x54 | 24 | origin x, y, z as 64-bit floats |
| 168 | 4 | number of channels (version 22) |
| 172 | | the channels (version 22) |

Behind the head lie the planes. Each has its packed length in 64 bits and a Zstandard frame. A plane is one byte of a value for all points: a 16-bit value takes two planes, the low one first.

**Version 22.** The first channel is `POSITION` with twelve planes. Its entry has 8 bytes, of which the last two are the length of the name, and then the name. In all others a byte with the size comes first (0, 1 or 2 for one, two or four bytes per point), then 7 bytes with the length of the name as the last two. The planes are sorted by size: position, then values of four bytes, two bytes, one byte.

- The values lie in pairs with the two swapped: point 0 at place 1, point 1 at place 0, and so on. A last single one keeps its place.
- **Position:** the 96-bit number is the difference to the one before; the first counts from 0. The sum has the bits of the three axes woven together: bit 0 for x, 1 for y, 2 for z, 3 for x again. Each axis gives 32 bits. The coordinate is origin + (value − 2^31) × step.
- **`INTENSITY`:** 16 bits, also a difference to the one before; the sum is kept to 16 bits.
- **`R`, `G`, `B`:** the last three planes. The first holds green as the difference to the one before. The second holds blue and the third red, each as the difference to the green of the same point.
- Each block begins anew from 0.

**Other blocks.** No differences and no swapped pairs.

| Plane | Meaning |
|---|---|
| 0–3 | a 32-bit number with 10 bits per axis, woven in the same way; coordinate = origin + value × step |
| 12, 13 | colour of 16 bits: 5 red, 6 green, 5 blue; 0 for none |
| 14, 15 | brightness |
| the last three of 19 or more | direction, a signed byte per axis, 127 for 1 |

A position of 0 after the first point marks an empty place.

### Points in LGS

The section is masked with a pattern of 1024 bytes that repeats. When it is taken off, the data begin with `UDS4` and the number 7.

| Offset | Size | Meaning |
|---|---|---|
| 8 | 4 | length of the head, less 8 bytes |
| 12 | 8 | edge of the cube, a 64-bit float |
| 28 | 4 | number of levels, counting the cube itself |
| 32 | 24 | scale in x, y, z |
| 56 | 24 | origin |
| 104 | 24 | middle of the used part, in parts of the cube |
| 128 | 24 | half its size |
| 152 | 4 | number of pairs of text |
| 156 | | the pairs: a key and a value, each with its length in 16 bits and a zero byte at the end |

The key `UniquePointCount` gives the number of points. `ModelAttributes` lists the channels, for example `udRGB:u32 udIntensity:u16`.

A list of blocks follows. A block holds a piece of the tree and then the values of its points, channel after channel. The pieces strung together are the tree level by level, one byte for each cell: a set bit is a filled part of the cell, with bit number = x + 2y + 4z. The filled cells of the last level are the points. A point lies in the middle of its cell.

A cell with several filled parts passes its own colour and brightness on to the first of them. Only the others have values of their own. Colours have the bytes blue, green, red and one more.

## Open questions and notes

- All of this rests on one reader, whose authors worked from files. The pattern of the mask is left out here; the reader finds it in the file itself.
- The planes 4–11 of the older LGSx blocks are not explained.
- The panorama pictures that such projects show are not covered by the reader.
- Still to find: what lies in the other entries, such as the panorama pictures

## Sources

- Date: no source
- [PclIO: LgsxDocument.cs](https://github.com/IOExtend/PclIO/blob/99248213603a7bd9142be18a091b28da5cab190f/src/PclIO/Formats/Leica/LgsxDocument.cs), [LegacyLgsScan.cs](https://github.com/IOExtend/PclIO/blob/99248213603a7bd9142be18a091b28da5cab190f/src/PclIO/Formats/Leica/LegacyLgsScan.cs)
