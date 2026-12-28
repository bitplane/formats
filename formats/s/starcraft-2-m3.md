---
id: starcraft-2-m3
name: "Blizzard M3 model"
also_known_as: ["MDX3", "MD33", "MD34"]
kinds: ["3D model or scene"]
extensions: ["m3", "m3a"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Blizzard Entertainment"]
first_released: "<=2010"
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

# Blizzard M3 model

The models of StarCraft II and Heroes of the Storm, made by Blizzard. A file holds meshes, bones, materials, animations, particles, lights, cameras and physics. Files named `.m3a` hold animations for a model in another file.

## How to recognise it

The first four bytes are `43DM`. Read as a number with the low byte first, and then written with its high byte first, this is `MD34`. Files from the test period of StarCraft II begin with `33DM`.

## Versions and variants

| Mark | Difference |
|---|---|
| `MD33` | header of 20 bytes, references of 8 bytes |
| `MD34` | header of 24 bytes, references of 12 bytes |

Each kind of section has its own version number, too. The main one, `MODL`, is known in the versions 20, 21, 23, 24, 25, 26, 28, 29 and 30, with 748 to 868 bytes.

## What opens it

| Program | What it does |
|---|---|
| m3studio | add-on for Blender, reads and writes |
| m3addon | older add-on for Blender, reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Table of all sections and fields: [structures.xml](https://github.com/Solstice245/m3studio/blob/bef1b08136d73d6b530d07068dbb510aeba4c6db/structures.xml)
- Reader of the container and of the corner points: [io_m3.py](https://github.com/Solstice245/m3studio/blob/bef1b08136d73d6b530d07068dbb510aeba4c6db/io_m3.py)
- Import into Blender: [io_m3_import.py](https://github.com/Solstice245/m3studio/blob/bef1b08136d73d6b530d07068dbb510aeba4c6db/io_m3_import.py)
- The older add-on: [m3.py](https://github.com/SC2Mapster/m3addon/blob/58935005c4465a219a740f6b740253533eda773f/m3.py)

## Samples

None recorded yet.

## Original software

- [StarCraft II, demo 1.0.0.17164](https://archive.org/details/starcraft-ii-demo-1-0-0-17164), December 2010
- [StarCraft II: Wings of Liberty 1.0.0.15405](https://archive.org/details/starcraft-ii-pc), Windows, 2010, DVD

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**Header (`MD34`)**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | mark |
| 4 | 4 | offset of the index |
| 8 | 4 | number of entries in the index |
| 12 | 12 | reference to the section `MODL` |

**A reference** has the number of items, the number of the section in the index, and 4 bytes with bits. In `MD33` the bits are missing.

**The index** lies at the end. Each entry has 16 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | name of the section, with its letters in reverse order |
| 4 | 4 | offset of the section in the file |
| 8 | 4 | number of items in it |
| 12 | 4 | version of the item |

A section is a plain list of items of one size, which depends on name and version. Sections are filled up with bytes AA hex to a multiple of 16.

**Some sections**

| Name | Contents |
|---|---|
| `MODL` | the model: references to all other lists, bits for the layout of the corner points |
| `SEQS` | names, times and speed of the animations |
| `STC_`, `STG_` | which animated values belong to an animation, and the groups of these |
| `BONE` | bone: name, number of the parent, place, rotation, size; 160 bytes |
| `IREF` | rest position of a bone, a matrix of 4 × 4 |
| `DIV_` | mesh: references to triangles, regions and batches |
| `REGN` | region: first corner point, number of points, first index, number of indices, bones used |
| `BAT_` | batch: ties a region to a material |
| `MATM` | kind of a material and its number in the list for that kind |
| `MAT_`, `LAYR` | standard material and its texture layers |
| `U8__`, `U16_`, `U32_`, `REAL`, `VEC3`, `CHAR` and others | plain numbers, vectors and text |

**Corner points.** They lie in one section of bytes. Bits in `MODL` say what a point has, in this order:

| Bits (hex) | Part |
|---|---|
| 1 | position, three floating-point numbers |
| 20, 40 | two weights each. First all weights, then all bone numbers, 1 byte each; the bone number points into the list of the region |
| 80 | normal, three floating-point numbers |
| 800000 | normal, 3 bytes, and 1 byte for the sign |
| 200 | colour, 4 bytes |
| 2000 to 10000 | places in the texture as floating-point numbers |
| 20000, 40000, 80000, 100000, 40000000 | places in the texture, two 2-byte numbers with sign each |
| 200000, 400000 | normal and tangent as floating-point numbers |
| 1000000 | tangent, 3 bytes, and 1 byte that is not used |

A byte b of a normal stands for b ÷ 255 × 2 − 1. A place in the texture is multiplied by the region's factor (16 in older regions) and divided by 32768; the region's offset is added. The vertical place counts from the top.

**Triangles** are lists of 2-byte numbers, three to a triangle. From version 3 of `REGN` they count from the first point of the region; in older versions they count from the start of all points.

**Animated values** have 2 bytes for the way between two keys (0 none, 1 in a straight line), 2 bytes of bits, a number of 4 bytes, the value without animation, the null value and 4 bytes that are not used. The number leads through `STC_` to the keys.

## Open questions and notes

- m3studio continues the work of m3addon, so the two are not independent. Another description was seen in a search but not opened for this page.

## Sources

- Date: <https://en.wikipedia.org/wiki/StarCraft_II:_Wings_of_Liberty>
- [structures.xml](https://github.com/Solstice245/m3studio/blob/bef1b08136d73d6b530d07068dbb510aeba4c6db/structures.xml)
- [io_m3.py](https://github.com/Solstice245/m3studio/blob/bef1b08136d73d6b530d07068dbb510aeba4c6db/io_m3.py)
- [io_m3_import.py](https://github.com/Solstice245/m3studio/blob/bef1b08136d73d6b530d07068dbb510aeba4c6db/io_m3_import.py)
- [m3.py](https://github.com/SC2Mapster/m3addon/blob/58935005c4465a219a740f6b740253533eda773f/m3.py)
