---
id: smobj-stitch-mesh
name: "Stitch mesh (SMOBJ)"
also_known_as: ["SMOBJ", "augmented stitch mesh"]
kinds: ["3D model or scene"]
extensions: ["smobj", "sf"]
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

# Stitch mesh (SMOBJ)

A model of a knitted fabric, made by the Carnegie Mellon Textiles Lab. The fabric is a mesh of faces. Each face is a stitch of a named type, and each edge says whether yarn or a loop passes through it. The yarn isn't drawn in the file: how it runs in each type of face comes from a library. It was made for the lab's project Visual Knit Programming and used again in its collection KnitDB.

## How to recognise it

There is no signature. It is text like Wavefront OBJ, with lines that start with `L`, `v`, `f`, `T` and `e`.

## Versions and variants

Older files may have lines `tk`, `te`, `ts`, `st` and `s`, which the lab has replaced.

`.sf` is the library of face types, also text. For each face it has the corners, a label for each edge, and the curves of the yarn, as points in space. A face can also be made from another by a mirror image or by turning the yarn round.

## What opens it

| Program | What it does |
|---|---|
| [`knitout-to-smobj`](https://github.com/textiles-lab/smobj) | writes, from Knitout |
| [`smobj-to-yarns`](https://github.com/textiles-lab/smobj) | reads, and writes the yarn as [YARNS](../y/yarns-yarn-curves.md) |

The lab calls both unfinished. Its code has no licence.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The lab's description](https://github.com/textiles-lab/smobj/blob/9be5384cb6b5500574a429968de0987ca4bd27bc/README.md)
- [Source of the reader: `sm.cpp`](https://github.com/textiles-lab/smobj/blob/9be5384cb6b5500574a429968de0987ca4bd27bc/utilities/sm.cpp)

## Samples

- [`examples`](https://github.com/textiles-lab/smobj/tree/9be5384cb6b5500574a429968de0987ca4bd27bc/examples), next to the description. They haven't been opened here

## Original software

- [smobj](https://github.com/textiles-lab/smobj): tools and viewers, as source

## Related formats

- [YARNS yarn curves](../y/yarns-yarn-curves.md)
- Wavefront OBJ: where the way of writing comes from. No page here yet
- [Knitout](https://textiles-lab.github.io/knitout/knitout.html): the open language it can be made from. No page here yet

## Technical specification

Text, one item to a line. `#` starts a comment. Things are counted from 1.

| Line | Meaning |
|---|---|
| `L name edge edge …` | a type of face: its name and the label of each edge. `+` or `-` before a label is its direction. In the lab's library `y1` is one yarn, `l1` one loop and `x` nothing |
| `v x y z` | a corner |
| `f 2 4 3 1` | a face, by its corners. `2/1` adds a texture point, as in OBJ |
| `T n` | the type of a face; one for each, in the same order |
| `N n` | the line of the Knitout file each face came from; 0 if not known |
| `e 1/1 2/-4` | joins edge 1 of face 1 to edge 4 of face 2. The minus sign means turned round, which is the usual case |

These lines are optional:

| Line | Meaning |
|---|---|
| `h 1/1 f20 u` | a hint: this edge belongs on needle 20 of the front bed |
| `o 1/1 2/1 u` | a hint: this step of one face comes before that step of another |
| `t 1 name u` | a hint: which variant of the type to use |
| `I 1/1` | the order of all steps, as face and step |
| `U name length` | a unit of length. The first is always `U 1 1.0` |
| `c 1/1/1 0.1 1 1.0 2` | a checkpoint on a yarn, by face, edge and yarn, then pairs of a length and a unit: how much yarn there is up to the next checkpoint |

At the end of a hint, `u` means it came from the user, `i` that it was worked out from those, and `h` that it was a guess by the program.

Checkpoints stand in order along the yarn and so give its direction. The last on a yarn has no length.

## Open questions and notes

- The lab's description also has ideas for a binary kind. They were only proposed.

## Sources

- Date: no source
- [smobj: README](https://github.com/textiles-lab/smobj/blob/9be5384cb6b5500574a429968de0987ca4bd27bc/README.md)
- [`utilities/sm.cpp`](https://github.com/textiles-lab/smobj/blob/9be5384cb6b5500574a429968de0987ca4bd27bc/utilities/sm.cpp)
