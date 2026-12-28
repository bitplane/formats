---
id: jackhammer-map-jmf
name: "J.A.C.K. map (JMF)"
also_known_as: ["JMF", "Jackhammer map", "JHMF"]
kinds: ["3D model or scene"]
extensions: ["jmf"]
mime_types: []
platforms: ["Windows", "Linux"]
developers: ["Crystice Softworks"]
first_released: "<=2019"
date_basis: "sourced limit: the reader in Sledge Formats is of May 2019"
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

# J.A.C.K. map (JMF)

The project file of J.A.C.K., earlier Jackhammer, an editor for levels of Half-Life, Quake and related games. It keeps what a compiled map or a plain `.map` file loses: groups, cameras, paths, colours and what is selected or hidden.

## How to recognise it

The bytes `JHMF`, then a 32-bit version number, little-endian: 121 or 122 in the files of J.A.C.K.

## Versions and variants

The two programs whose source was read accept 121 and 122 only. The older versions are known from one description, whose author marks most of this as confirmed.

| Version | Written by | Difference |
|---|---|---|
| 112 | Jackhammer 1.0 | no paths for export, one special key, 48 bytes of values in an entity, no patches |
| 115 | Jackhammer 1.1 | four special keys, no patches |
| 119 | Jackhammer 1.1.855 | twelve special keys; patches |
| 121 | J.A.C.K. 1.1.1064 | thirteen special keys |
| 122 | J.A.C.K. 1.1.3773 | adds three background pictures |

Versions 112 and 115 also lack one of the 4-byte fields of a face.

## What opens it

| Program | What it does |
|---|---|
| MESS | open-source macro compiler for Half-Life maps; reads and writes JMF |
| Sledge Formats | open-source library of the editor Sledge; reads and writes JMF |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [JmfFormat.cs of MESS](https://github.com/pwitvoet/mess/blob/c111de8b8509cfa1c29e4077f6a3ebba2436509d/MESS/Formats/JMF/JmfFormat.cs): reader and writer
- [JackhamerJmfFormat.cs of Sledge Formats](https://github.com/LogicAndTrick/sledge-formats/blob/5cceb2eeb3ba3f6251db0481548efa6ce72e9dba/Sledge.Formats.Map/Formats/JackhamerJmfFormat.cs)
- [The JMF map format](https://github.com/cannister-of-sparrows/Quakeish-Formats/blob/6f2bde07a422554205de6a94cb2647d3364db6dd/JMF/Specification.md): description of the versions 112 to 122, with a mark for what is certain
- [JmfFace.cs](https://github.com/pwitvoet/mess/blob/c111de8b8509cfa1c29e4077f6a3ebba2436509d/MESS/Formats/JMF/JmfFace.cs) and [JmfEntity.cs](https://github.com/pwitvoet/mess/blob/c111de8b8509cfa1c29e4077f6a3ebba2436509d/MESS/Formats/JMF/JmfEntity.cs): meaning of some values

## Samples

None recorded yet.

## Original software

- [J.A.C.K. 1.1.3773](https://jack.hlfx.ru/en/download.html), Windows and Linux, the maker's own page. The program has been developed since August 2013

It was not opened for this page.

## Related formats

- [Quake and Half-Life map (BSP 29 and 30)](../q/quake-bsp.md): the compiled form of the map
- [Worldcraft RMF](../w/worldcraft-rmf.md): the map file of an older editor for the same games

## Technical specification

All numbers are little-endian. Whole numbers and floats have 4 bytes unless stated. A string is a 32-bit length and so many bytes; the length -1 stands for no string. A colour is four bytes: red, green, blue, alpha.

| Size | Meaning |
|---|---|
| 4 | `JHMF` |
| 4 | version |
| varies | recent paths for export: count, then strings |
| varies | only from version 122: background picture for the front, side and top view |
| varies | groups: count, then number, parent group or 0, flags, number of members, colour |
| varies | layers ("vis groups"): count, then name, number, colour, one byte 1 if visible |
| 24 | box of the part to be compiled: lowest and highest corner |
| varies | cameras: count, then position, point looked at, flags, colour |
| varies | paths: count, then the paths |
| varies | entities, up to the end of the file; the first is the world itself |

A background picture has its file name, scale (8-byte float), brightness, filter, 1 for inverted colours, offsets x and y, and 4 bytes of unknown meaning.

A path has class, name, kind, 4 unknown bytes, colour, the number of its points and the points. A point has a name, a target to fire, position, angles (three floats), flags, colour and a list of keys and values.

Entity

| Size | Meaning |
|---|---|
| string | class name |
| 12 | position |
| 4 | flags |
| 4 | group, 0 for none |
| 4 | topmost group |
| 4 | colour |
| 13 strings | names of special keys |
| 4 | spawn flags |
| 12 | angles |
| 4 | kind of rendering |
| 4 | colour of the effect |
| 8 | render mode, render effect |
| 4 | body and skin, 2 bytes each |
| 16 | sequence (whole number), frame rate, scale, radius (floats) |
| 28 | unknown |
| varies | keys and values: count, then pairs of strings |
| varies | layers: count, then their numbers |
| varies | brushes: count, then the brushes |

A brush has a number that is 1 if it is a curved patch, flags, group, topmost group, colour, count and numbers of its layers, the count of its faces, the faces, and the patch if there is one.

Face

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | flags for rendering |
| 4 | 4 | number of corners |
| 8 | 12 | direction of the texture to the right |
| 20 | 4 | shift of the texture, x |
| 24 | 12 | direction of the texture downwards |
| 36 | 4 | shift of the texture, y |
| 40 | 8 | scale of the texture, x and y |
| 48 | 4 | angle of the texture |
| 52 | 4 | how the texture is aligned: 1 to the world, 2 to the face |
| 56 | 12 | unknown to MESS, see the notes |
| 68 | 4 | flags of the surface or of the content |
| 72 | 64 | name of the texture, ended by a zero byte |
| 136 | 12 | normal of the plane |
| 148 | 4 | distance of the plane |
| 152 | 4 | axis: 0 x, 1 y, 2 z, 3 none |

Then for each corner position (three floats), texture position (two floats) and a number that is not 0 while it is selected.

A patch has the number of columns and rows, the same fields for the texture as a face, 4 more unknown bytes, and always 32 by 32 control points, one column after the other, of which only the first columns and rows count. A control point has position, normal, texture position and a mark for selected.

Flags: 1 has a position of its own, 2 selected, 8 hidden, 16 special rendering, 32 the world.

## Open questions and notes

MESS reverses the corners of each face when it loads them, so the order in the file is the opposite of the one that it works with. Seen from the front they go counter-clockwise.

The sources disagree in two places. MESS reads strings as UTF-8, while the description takes them for text in the Windows code page of the user. In a face MESS calls the last field before the texture name the content and does not know the three before it; the description says that these are value, an unknown number and content, and that the last one holds the flags of the surface, all as in Quake II.

## Sources

- Maker, platforms: [the maker's site](https://jack.hlfx.ru/en/) and [its downloads](https://jack.hlfx.ru/en/download.html)
- [JmfFormat.cs of MESS](https://github.com/pwitvoet/mess/blob/c111de8b8509cfa1c29e4077f6a3ebba2436509d/MESS/Formats/JMF/JmfFormat.cs)
- [JackhamerJmfFormat.cs of Sledge Formats](https://github.com/LogicAndTrick/sledge-formats/blob/5cceb2eeb3ba3f6251db0481548efa6ce72e9dba/Sledge.Formats.Map/Formats/JackhamerJmfFormat.cs)
- [The JMF map format](https://github.com/cannister-of-sparrows/Quakeish-Formats/blob/6f2bde07a422554205de6a94cb2647d3364db6dd/JMF/Specification.md)
- [JmfFace.cs](https://github.com/pwitvoet/mess/blob/c111de8b8509cfa1c29e4077f6a3ebba2436509d/MESS/Formats/JMF/JmfFace.cs)
- [JmfEntity.cs](https://github.com/pwitvoet/mess/blob/c111de8b8509cfa1c29e4077f6a3ebba2436509d/MESS/Formats/JMF/JmfEntity.cs)
