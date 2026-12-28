---
id: worldcraft-rmf
name: "Worldcraft Rich Map Format (RMF)"
also_known_as: ["Rich Map Format", "Valve Hammer Editor RMF", "Worldcraft map"]
kinds: ["3D model or scene"]
extensions: ["rmf", "rmx", "ol"]
mime_types: []
platforms: ["Windows"]
developers: ["Ben Morris", "Valve"]
first_released: "<=1997"
date_basis: "sourced limit: Valve took over Worldcraft in 1997, [GoldSrc](https://en.wikipedia.org/wiki/Worldcraft)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Worldcraft Rich Map Format (RMF)

The own file format of the map editor Worldcraft, which was made for Quake and later became Valve's editor for Half-Life under the name Valve Hammer Editor. It holds more than the text form, the [MAP file](../q/quake-map.md): the corners of every surface, colours, groups, layers that can be hidden, paths and cameras.

## How to recognise it

The file starts with a 4-byte float, the version, and the three letters `RMF`. In version 2.2 these seven bytes are `CD CC 0C 40 52 4D 46`.

A prefab library starts with the text `Worldcraft Prefab Library`, the bytes `0D 0A 1A` and the float 0.1.

[GIS Panorama's raster maps](../g/gis-panorama-rmf-mtw.md), [RealMedia and RealVideo](../r/realmedia.md) and [Raw Media Format (RMF)](../r/raw-media-format.md) use the same ending for quite different files.

## Versions and variants

| Version | Written by (according to Sledge) |
|---|---|
| 0.8 | Worldcraft 1.0a to 1.1 |
| 0.9 | Worldcraft 1.1a |
| 1.4 | Worldcraft 1.3 |
| 1.6 | Worldcraft 1.5b |
| 1.8 | Worldcraft 1.6 to 2.1 |
| 2.2 | Worldcraft 3.3, Valve Hammer Editor 3.4 and 3.5 |

Files that end in `.rmx` have the same layout. Prefab libraries, with the ending `.ol`, hold several maps in one file.

## What opens it

| Program | What it does |
|---|---|
| Sledge | map editor, open source; its library reads all versions and the prefab libraries, and writes version 2.2 |
| Map2Prop | turns maps into models for Half-Life; reads RMF according to its documentation |
| Worldcraft, Valve Hammer Editor 3 | the original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No description by the makers was found. The two sources below agree on version 2.2. Only Sledge describes the older versions.

- [WorldcraftRmfFormat.cs](https://github.com/LogicAndTrick/sledge-formats/blob/5cceb2eeb3ba3f6251db0481548efa6ce72e9dba/Sledge.Formats.Map/Formats/WorldcraftRmfFormat.cs), reader and writer of Sledge
- [BinaryExtensions.cs](https://github.com/LogicAndTrick/sledge-formats/blob/5cceb2eeb3ba3f6251db0481548efa6ce72e9dba/Sledge.Formats/BinaryExtensions.cs), the strings and colours
- [WorldcraftPrefabLibrary.cs](https://github.com/LogicAndTrick/sledge-formats/blob/5cceb2eeb3ba3f6251db0481548efa6ce72e9dba/Sledge.Formats.Map/Formats/WorldcraftPrefabLibrary.cs), the prefab libraries
- [RMF Format Specification](https://erty-gamedev.github.io/Docs-Map2Prop/format_specs/rmf.html) of Map2Prop, which names the program MESS and Valve's wiki as its sources

## Samples

- [Test files of Sledge](https://github.com/LogicAndTrick/sledge-formats/tree/5cceb2eeb3ba3f6251db0481548efa6ce72e9dba/Sledge.Formats.Map.Tests/Resources): folder `rmf` with files of the versions 0.8 to 1.6 and others, folder `prefab` with two libraries (not opened)

## Original software

- [Worldcraft and Valve Hammer Editor](https://archive.org/details/goldsrc_worldcraft_valvehammereditor), Windows, collection of versions from 1.0 on
- [Worldcraft 1.6](https://archive.org/details/wc-16a), 1998, Windows, disc image
- [Worldcraft 1.6](https://archive.org/details/the-forge-worldcraft-1.6-archive), with files from the site The Forge

## Related formats

- [Quake map source (MAP)](../q/quake-map.md): the text form of the same maps, for the compilers
- [Valve Map Format (VMF)](../v/valve-map-format-vmf.md): the later format of the same editor, a text
- [J.A.C.K. map (JMF)](../j/jackhammer-map-jmf.md): the format of a later editor
- [Quake and Half-Life map (BSP 29 and 30)](../q/quake-bsp.md): the compiled map

## Technical specification

All numbers are little-endian; floats have 4 bytes. There are two kinds of text:

- **fixed**: a field of a given length, ends with a zero byte
- **counted**: one byte with the length, then the text. The length includes the closing zero byte. Sledge keeps to 128 bytes, as the editor can't deal with more.

**Start of the file**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | version, float |
| 4 | 3 | `RMF` |
| 7 | 4 | number of VisGroups, not in versions 0.8 and 0.9 |

**VisGroup**, 140 bytes. A VisGroup is a set of objects that can be hidden together.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 128 | name, fixed |
| 128 | 4 | colour: red, green, blue, alpha |
| 132 | 4 | number of the group |
| 136 | 1 | 1 if visible |
| 137 | 3 | unused |

The world follows, and in it all other objects.

**Every object** starts with these fields:

| Size | Meaning |
|---|---|
| varies | kind, counted: `CMapWorld`, `CMapGroup`, `CMapSolid` or `CMapEntity` |
| 4 | number of its VisGroup, 0 if none |
| 3 | colour: red, green, blue |
| 4 | number of objects inside it |
| varies | these objects, one after the other |

In versions 0.8 and 0.9 a 4-byte count, normally 8, and that many single bytes with group numbers stand in place of the number of the VisGroup.

A group (`CMapGroup`) has no further fields.

**World and entity** go on with their keys and values:

| Size | Meaning |
|---|---|
| varies | class name, counted; `worldspawn` for the world |
| 4 | unused |
| 4 | spawn flags |
| 4 | number of keys |
| varies | key and value, both counted, for each key |
| 12 | unused, from version 1.6 on |

An entity then has 2 unused bytes, its place as three floats, and 4 unused bytes. The place counts only for entities without brushes.

The world of versions 0.8 and 0.9 has its VisGroups here: a 4-byte count, then for each a fixed name of 128 bytes, a 4-byte colour, one byte for the number, one byte for visible and 2 unused bytes.

From version 1.4 on the world ends with a 4-byte count of paths.

**Path**

| Size | Meaning |
|---|---|
| 128 | name, fixed |
| 128 | class of its points, fixed, such as `path_corner` |
| 4 | direction: 0 one way, 1 in a circle, 2 there and back |
| 4 | number of points |

Each point has its place as three floats, a 4-byte number, a fixed name of 128 bytes, a 4-byte count of keys, and the keys and values as counted texts.

**Brush** (`CMapSolid`): after the common fields a 4-byte number of faces, then the faces.

**Face in version 2.2**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 260 | texture name, fixed; Map2Prop gives 256 bytes and 4 unknown ones |
| 260 | 12 | direction of the texture's s axis, 3 floats |
| 272 | 4 | shift along s, float |
| 276 | 12 | direction of the t axis, 3 floats |
| 288 | 4 | shift along t, float |
| 292 | 4 | rotation in degrees, float; the axes already contain it |
| 296 | 4 | scale along s, float |
| 300 | 4 | scale along t, float |
| 304 | 4 | unused |
| 308 | 4 | flags of the surface |
| 312 | 4 | flags of the contents |
| 316 | 4 | value |
| 320 | 4 | number of corners, n |
| 324 | 12 n | corners, 3 floats each |
|  | 36 | three points of the plane, 3 floats each |

Map2Prop treats the 16 bytes before the number of corners as unknown. Sledge names the last three numbers after those that [Quake II](../q/quake-map.md) uses. The corners run clockwise. The three points mean the same as in a MAP file.

**Face in older versions.** The texture is described as in Quake, without axes. After the name come rotation, shift along s, shift along t, scale along s and scale along t, five floats.

| Version | Texture name | After the scales |
|---|---|---|
| 0.8 | 16 bytes | nothing |
| 0.9 | 40 bytes | nothing |
| 1.4, 1.6 | 40 bytes | 4 unused bytes |
| 1.8 | 260 bytes | 16 bytes as in version 2.2 |

The number of corners, the corners and the three points follow as in version 2.2.

**End of the file.** The fixed text `DOCINFO` of 8 bytes may follow, and after it:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | version of this part, float; Sledge writes 0.2 |
| 4 | 4 | which camera is in use, starting at 0 |
| 8 | 4 | number of cameras |

Each camera has two points of three floats: where it stands and where it looks. The part may be missing.

**Prefab library**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 28 | `Worldcraft Prefab Library`, then `0D 0A 1A` |
| 28 | 4 | version, float 0.1 |
| 32 | 4 | place of the list, from the start of the file |
| 36 | 4 | number of maps |
| 40 | 500 | description, fixed |
| 540 | 4 | unused |

The maps follow as complete RMF files. The list has 544 bytes for each map:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | place of the map, from the start of the file |
| 4 | 4 | its size in bytes |
| 8 | 31 | name, fixed |
| 39 | 500 | description, fixed |
| 539 | 5 | unused |

## Open questions and notes

- It isn't known what the unused bytes were meant for.

## Sources

- [WorldcraftRmfFormat.cs](https://github.com/LogicAndTrick/sledge-formats/blob/5cceb2eeb3ba3f6251db0481548efa6ce72e9dba/Sledge.Formats.Map/Formats/WorldcraftRmfFormat.cs)
- [BinaryExtensions.cs](https://github.com/LogicAndTrick/sledge-formats/blob/5cceb2eeb3ba3f6251db0481548efa6ce72e9dba/Sledge.Formats/BinaryExtensions.cs)
- [WorldcraftPrefabLibrary.cs](https://github.com/LogicAndTrick/sledge-formats/blob/5cceb2eeb3ba3f6251db0481548efa6ce72e9dba/Sledge.Formats.Map/Formats/WorldcraftPrefabLibrary.cs)
- [RMF Format Specification](https://erty-gamedev.github.io/Docs-Map2Prop/format_specs/rmf.html)
