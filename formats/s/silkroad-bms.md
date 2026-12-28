---
id: silkroad-bms
name: "BMS mesh (Silkroad Online)"
also_known_as: ["JMXVBMS"]
kinds: ["3D model or scene"]
extensions: ["bms"]
mime_types: []
platforms: ["Windows"]
developers: ["Joymax"]
first_released: "<=2005"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# BMS mesh (Silkroad Online)

The meshes of the online game Silkroad Online (2005). Each file has one mesh with a material, and lists for bones, cloth, collisions and hiding what lies behind.

## How to recognise it

The file starts with the 12 letters `JMXVBMS 0110`. One reader also takes `JMXVBMS 0109`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis with the [plugin by finale00](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_silkroad_bms.py) | reads the mesh and the texture |
| [sr_formats](https://github.com/Veykril/sr_formats/blob/51796b5d8f568a7c4f953198906f1e8438ab4c7c/src/jmxvbms.rs) | a Rust library that reads all parts of the file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SilkroadDoc, JMXVBMS](https://github.com/DummkopfOfHachtenduden/SilkroadDoc/wiki/JMXVBMS): a description of the whole file
- [Noesis plugin `fmt_silkroad_bms.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_silkroad_bms.py): a reader of the mesh
- [sr_formats, `jmxvbms.rs`](https://github.com/Veykril/sr_formats/blob/51796b5d8f568a7c4f953198906f1e8438ab4c7c/src/jmxvbms.rs): a second reader, of all parts

## Samples

None recorded yet.

## Original software

- [Silkroad Online 1.01](https://archive.org/details/silkroadonlineclient20050930), Windows, 30 September 2005: the program of the game for the whole world
- [Silkroad Online 1.240](https://archive.org/details/silkroadonlineclient20081219), 19 December 2008
- [Silkroad Online 1.377](https://archive.org/details/silkroad-online-global-official-v-1-377), 2012
- [Silkroad Online 2.051](https://archive.org/details/ksro_2_051), the Korean edition

## Related formats

None known.

## Technical specification

Numbers have the low byte first, and 4 bytes if nothing else is said. Coordinates are floating point. A text is a length and the letters. Point numbers have 2 bytes and count from 0. The header:

| Offset | Meaning |
|---|---|
| 0 | `JMXVBMS 0110` (12 bytes) |
| 12 | offset of the points |
| 16 | offset of the bones |
| 20 | offset of the triangles |
| 24 | offset of the cloth points |
| 28 | offset of the cloth edges |
| 32 | offset of the box |
| 36 | offset of the hiding part |
| 40 | offset of the walking mesh |
| 44, 48 | offsets of two parts that no known file uses |
| 52 | unknown |
| 56 | flags of the walking mesh, see there |
| 60 | number of parts, 1 |
| 64 | flags of the points |
| 68 | 0 |
| 72 | name (text), name of the material (text), and an unknown number |

All offsets count from the start of the file.

**Points:** their number, then for each: place (12), normal (12), place on the texture (8). With flag 0x400 there follow a place on the light map (8), and with flag 0x800 36 bytes for shape changes. Every point ends with a floating point number and two whole numbers of unknown use. So a plain point has 44 bytes, and one with a light map 52. After the last point, flag 0x400 adds the name of the light map (text, a `.ddj` file).

**Bones:** their number and their names (text). If there are any, each point then has 6 bytes: number of a bone (1), its weight (2), number of a second bone (1), its weight (2).

**Triangles:** their number, then three point numbers for each.

**Cloth points:** their number (0 or the same as that of the points), then for each how far it can move (floating point) and whether it is held fast (4 bytes, 0 or not). **Cloth edges:** their number, then for each two point numbers (4 bytes each) and how far it can stretch; after that as many whole numbers as there are edges, and nine settings for the movement: a whole number, seven floating point numbers, a whole number. If there are no edges, nothing follows their number.

**Box:** 6 floating point numbers.

**Hiding part:** how many there are, 0 or 1 in known files, then for each a name, points (12 bytes each) and triangles.

**Walking mesh**, only if its offset isn't 0. These lists follow one another, each with its number of entries in front:

1. points: place (12) and one byte
2. cells: three point numbers and an unknown number (2 bytes), and one more byte if flag 2 is set
3. outer edges: two point numbers, two numbers of the cells on both sides (2 bytes each, 0xFFFF for none), flags (1 byte), and one more byte if flag 1 is set
4. inner edges, built in the same way
5. names of events (texts), only if flag 4 is set
6. two floating point numbers and two whole numbers of unknown use, without a number in front
7. a list of lists of 2-byte numbers, each list with its own number of entries in front

The material name is looked up in another file of the game. The plugin takes a `.ddj` texture with the same name as the mesh instead. That is a DDS picture after 20 bytes.

## Open questions and notes

- The Rust reader doesn't know what flag 0x800 of the points means and doesn't look for the 36 bytes that the description gives.

## Sources

- Date: <https://en.wikipedia.org/wiki/Silkroad_Online>
- [SilkroadDoc, JMXVBMS](https://github.com/DummkopfOfHachtenduden/SilkroadDoc/wiki/JMXVBMS)
- [Noesis plugin `fmt_silkroad_bms.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_silkroad_bms.py)
- [sr_formats, `jmxvbms.rs`](https://github.com/Veykril/sr_formats/blob/51796b5d8f568a7c4f953198906f1e8438ab4c7c/src/jmxvbms.rs)
