---
id: yarns-yarn-curves
name: "Yarn curves (YARNS)"
also_known_as: ["YARNS"]
kinds: ["3D model or scene"]
extensions: ["yarns"]
mime_types: []
platforms: []
developers: ["Carnegie Mellon Textiles Lab"]
first_released: ""
date_basis: "no source; the lab's repository dates from May 2019"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Yarn curves (YARNS)

The path of each yarn in a piece of knitting, as points in space, with its thickness and colour. It is made by the Carnegie Mellon Textiles Lab from a [stitch mesh](../s/smobj-stitch-mesh.md), to be shown on the screen or used in a simulation of the fabric.

## How to recognise it

The file starts with the four characters `f3..`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [`smobj-to-yarns`](https://github.com/textiles-lab/smobj) | writes, from a stitch mesh and a library of faces |
| [`web/view-yarns.html`](https://github.com/textiles-lab/smobj/blob/9be5384cb6b5500574a429968de0987ca4bd27bc/web/view-yarns.html) | shows it in a browser |

The lab calls both unfinished. Its code has no licence.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The lab's description](https://github.com/textiles-lab/smobj/blob/9be5384cb6b5500574a429968de0987ca4bd27bc/README.md)
- [Source of the reader and writer: `sm.cpp`](https://github.com/textiles-lab/smobj/blob/9be5384cb6b5500574a429968de0987ca4bd27bc/utilities/sm.cpp)

## Samples

- [`examples`](https://github.com/textiles-lab/smobj/tree/9be5384cb6b5500574a429968de0987ca4bd27bc/examples): three `.yarns` files, with their stitch meshes. They haven't been opened here

## Original software

- [smobj](https://github.com/textiles-lab/smobj): tools and viewers, as source

## Related formats

- [Stitch mesh (SMOBJ)](../s/smobj-stitch-mesh.md)

## Technical specification

Numbers have their low byte first. The file is six blocks, always in this order. Each has a name of 4 characters, the length of its data in bytes as a 32-bit number, and the data.

| Name | Bytes for each item | Holds |
|---|---|---|
| `f3..` | 12 | points: x, y and z as 32-bit floating point numbers |
| `src.` | 4 | for each point, the line of the source file that made the piece after it |
| `yarn` | 16 | for each yarn: its first point, the point after its last, its radius as a floating point number, and red, green, blue and alpha in a byte each |
| `strs` | 1 | text that the next block points into |
| `unit` | 12 | for each unit of length: where its name starts and ends in `strs`, and its length as a floating point number. The first is called `1` |
| `chk.` | 12 | for each checkpoint: a point, a length as a floating point number, and a unit. It is how much yarn there is up to the next checkpoint. Sorted by point, then unit |

Points and units are counted from 0.

To draw a yarn, take the middle of each piece between two points, and join these with quadratic Bézier curves that have the points as controls.

The lab calls the last three blocks unfinished, but its own readers want all six.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [smobj: README](https://github.com/textiles-lab/smobj/blob/9be5384cb6b5500574a429968de0987ca4bd27bc/README.md)
- [`utilities/sm.cpp`](https://github.com/textiles-lab/smobj/blob/9be5384cb6b5500574a429968de0987ca4bd27bc/utilities/sm.cpp)
- [`web/view-yarns.html`](https://github.com/textiles-lab/smobj/blob/9be5384cb6b5500574a429968de0987ca4bd27bc/web/view-yarns.html)
