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
needs: ["date", "samples", "original software"]
---

# BMS mesh (Silkroad Online)

The meshes of the online game Silkroad Online (2005). Each file has one mesh with a material, and lists for bones, cloth, collisions and hiding what lies behind.

## How to recognise it

The file starts with the 12 letters `JMXVBMS 0110`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis with the [plugin by finale00](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_silkroad_bms.py) | reads the mesh and the texture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SilkroadDoc, JMXVBMS](https://github.com/DummkopfOfHachtenduden/SilkroadDoc/wiki/JMXVBMS): a description of the whole file
- [Noesis plugin `fmt_silkroad_bms.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_silkroad_bms.py): a reader of the mesh

## Samples

None recorded yet.

## Original software

None recorded yet.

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
| 56 | kind of the walking mesh: 0 none, 1 edges, 2 cells, 4 events |
| 60 | number of parts, 1 |
| 64 | flags of the points |
| 68 | 0 |
| 72 | name (text), name of the material (text), and an unknown number |

All offsets count from the start of the file.

**Points:** their number, then for each: place (12), normal (12), place on the texture (8). With flag 0x400 there follow a place on the light map (8), and with flag 0x800 36 bytes for shape changes. Every point ends with a floating point number and two whole numbers of unknown use. So a plain point has 44 bytes, and one with a light map 52. After the last point, flag 0x400 adds the name of the light map (text, a `.ddj` file).

**Bones:** their number and their names (text). If there are any, each point then has 6 bytes: number of a bone (1), its weight (2), number of a second bone (1), its weight (2).

**Triangles:** their number, then three point numbers for each.

**Cloth points:** their number (0 or the same as that of the points), then for each how far it can move and whether it is held fast. **Cloth edges:** their number, then for each two point numbers (4 bytes each) and how far it can stretch; after that the numbers of the edges and nine settings for the movement.

**Box:** 6 floating point numbers.

**Hiding part:** 1 if there is one, then a name, points (12 bytes each) and triangles.

The walking mesh is described in the first document.

The material name is looked up in another file of the game. The plugin takes a `.ddj` texture with the same name as the mesh instead. That is a DDS picture after 20 bytes.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Silkroad_Online>
- [SilkroadDoc, JMXVBMS](https://github.com/DummkopfOfHachtenduden/SilkroadDoc/wiki/JMXVBMS)
- [Noesis plugin `fmt_silkroad_bms.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_silkroad_bms.py)
