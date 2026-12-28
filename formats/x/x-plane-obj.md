---
id: x-plane-obj
name: "X-Plane object (OBJ8)"
also_known_as: ["OBJ8", "X-Plane OBJ"]
kinds: ["3D model or scene"]
extensions: ["obj"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Laminar Research"]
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
needs: []
---

# X-Plane object (OBJ8)

Scenery and parts of aircraft for the flight simulator X-Plane. It is a text format with no connection to Wavefront's OBJ. A model can move with the state of the aircraft: a needle, a wheel, a flap.

## How to recognise it

Three lines at the beginning: `I` or `A`, then `800`, then `OBJ`.

## Versions and variants

The maker describes the format under the number 800, which came with X-Plane 8. Later versions of the simulator added commands without changing the number. The maker advises `A` for files with Macintosh line ends and `I` for those of Unix and DOS.

## What opens it

| Program | What it does |
|---|---|
| X-Plane | the simulator |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Laminar Research: OBJ8 file format specification](https://developer.x-plane.com/article/obj8-file-format-specification/)

## Samples

From the tests of XPlane2Blender, the exporter in X-Plane's own GitHub account:

- [`test_multiple_export_works_simple.obj`](https://github.com/X-Plane/XPlane2Blender/blob/ee03ed6a96601199d7bccf3d65fb1378664e828e/tests/addon/fixtures/test_multiple_export_works_simple.obj) (1,024 bytes)
- [`test_multiple_export_works_uv_map.obj`](https://github.com/X-Plane/XPlane2Blender/blob/ee03ed6a96601199d7bccf3d65fb1378664e828e/tests/addon/fixtures/test_multiple_export_works_uv_map.obj) (25,011 bytes)
- [`armature_rotation_arbitrary_axis.obj`](https://github.com/X-Plane/XPlane2Blender/blob/ee03ed6a96601199d7bccf3d65fb1378664e828e/tests/animation/fixtures/TestCase1/armature_rotation_arbitrary_axis.obj) (3,425 bytes)

## Original software

- [X-Plane 12, free demo](https://www.x-plane.com/desktop/try-it/), Laminar Research, for Windows, macOS and Linux
- [XPlane2Blender](https://github.com/X-Plane/XPlane2Blender/blob/ee03ed6a96601199d7bccf3d65fb1378664e828e/README.md), the export add-on for Blender, source

## Related formats

- [Wavefront OBJ model and MTL material](../w/wavefront-obj.md): another format with the same ending

## Technical specification

One command stands on each line. A line that begins with `#` is a comment.

Lengths are in metres. X points east, Y up and Z south. The front of a triangle is the side from which its corners run clockwise. Colours run from 0 to 1.

First come the textures (`TEXTURE`, `TEXTURE_LIT` for the picture at night, `TEXTURE_NORMAL`) and `POINT_COUNTS` with four numbers: points of triangles, points of lines, lights, and entries of the index list. The tables follow:

| Line | Meaning |
|---|---|
| `VT` | a point: position, normal and texture coordinate, eight numbers |
| `VLINE` | a point of a line: position and colour |
| `VLIGHT` | a light; no longer used |
| `IDX`, `IDX10` | one or ten entries of the index list. They count the points from 0. |

The commands come after the tables. They run in order, and each one changes how the following ones are drawn:

| Command | Meaning |
|---|---|
| `TRIS` offset count | draws triangles from a part of the index list |
| `LINES` offset count | draws lines |
| `ATTR_LOD` near far | the following is drawn only at this distance in metres |
| `ANIM_begin`, `ANIM_end` | encloses parts that move together |
| `ANIM_rotate`, `ANIM_trans` | turns or moves by the value of a variable of the simulator |

## Open questions and notes

- The description is long. Only its main parts are given here.

## Sources

- [Laminar Research: OBJ8 file format specification](https://developer.x-plane.com/article/obj8-file-format-specification/)
