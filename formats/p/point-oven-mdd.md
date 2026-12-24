---
id: point-oven-mdd
name: "MDD point cache"
also_known_as: ["Motion Designer Document", "Point Oven Deformation Data"]
kinds: ["animation", "3D model or scene"]
extensions: ["mdd"]
mime_types: []
platforms: []
developers: []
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
needs: ["date", "developer", "developer", "samples", "original software"]
---

# MDD point cache

A file with the movement of every corner of a mesh, one full set of positions for each frame. It holds no faces: the program needs the matching mesh. The format comes from the animation program LightWave. Lists of formats also name it after Point Oven.

## How to recognise it

There is no mark. A test is possible with the length: a file with F frames and P points has 8 + 4 × F + 12 × F × P bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Blender | an add-on that came with the program reads an MDD into shape keys and writes one |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MDD file exporter and importer](https://rodolphe-vaillant.fr/entry/134/mdd-file-exporter-importer-source-code-c-c), by Rodolphe Vaillant: the layout and C code that reads and writes it
- [import_mdd.py](https://github.com/blender/blender-addons/blob/b42d68627734cb18af0e6f41537063984313a284/io_shape_mdd/import_mdd.py) and [export_mdd.py](https://github.com/blender/blender-addons/blob/b42d68627734cb18af0e6f41537063984313a284/io_shape_mdd/export_mdd.py) of the add-on for Blender: a second reader and writer

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [LightWave object](../l/lightwave-object.md) is the mesh format of LightWave.
- [BVH (Biovision Hierarchy)](../b/bvh-biovision-hierarchy.md) stores the movement of a skeleton instead of all points.

## Technical specification

All numbers are big-endian, also on a PC.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of frames F, signed whole number |
| 4 | 4 | number of points P, signed whole number |
| 8 | 4 × F | time of each frame, float |
|  | 12 × F × P | for each frame, x, y and z of every point, floats |

The points are in the order of the mesh they belong to. The add-on for Blender writes the times in seconds, as the number of the frame divided by the frames per second.

## Open questions and notes

- The axes are those of the program that wrote the file. The exporter of Blender has a switch that turns the axes for programs in which y points up.
- Who designed the format, and when, was not found in a source that could be opened.

## Sources

- [MDD file exporter and importer](https://rodolphe-vaillant.fr/entry/134/mdd-file-exporter-importer-source-code-c-c)
- [import_mdd.py](https://github.com/blender/blender-addons/blob/b42d68627734cb18af0e6f41537063984313a284/io_shape_mdd/import_mdd.py)
- [export_mdd.py](https://github.com/blender/blender-addons/blob/b42d68627734cb18af0e6f41537063984313a284/io_shape_mdd/export_mdd.py)
