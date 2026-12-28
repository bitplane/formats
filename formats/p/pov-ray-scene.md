---
id: pov-ray-scene
name: "POV-Ray scene"
also_known_as: ["POV-Ray Scene Description Language", "POV-Ray SDL", "POV"]
kinds: ["3D model or scene"]
extensions: ["pov", "inc"]
mime_types: []
platforms: ["Windows", "Unix"]
developers: ["POV-Team"]
first_released: "1991"
date_basis: "sourced: the first release of POV-Ray on July 29, 1991"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# POV-Ray scene

The scene files of the free ray tracer POV-Ray. A scene isn't a list of data but a small program in text: it can calculate, repeat parts and define its own commands.

## How to recognise it

A text file. There is no signature. Typical words are `camera {`, `light_source {`, `#declare`, `#include "colors.inc"` and `union {`. Files from version 3.7 on should start with a line like `#version 3.7;`.

## Versions and variants

| Ending | Use |
|---|---|
| `.pov` | the scene |
| `.inc` | parts for other scenes: colours, textures, shapes, commands |

The language grew with the program. `#version` says for which version a file was written, and the program then keeps to the old rules where it can. The semicolon after the number came with 3.1.

## What opens it

| Program | What it does |
|---|---|
| POV-Ray | reads; the original program, free and open source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- POV-Ray 3.7: [the language](https://www.povray.org/documentation/3.7.0/r3_3.html)
- POV-Ray 3.7: [all parts of a scene](https://www.povray.org/documentation/3.7.0/r3_4.html)
- POV-Ray: [the part of the program that reads the words](https://github.com/POV-Ray/povray/blob/bc2ce61dcae41e78db5d8e0acc8d75229ec8babd/source/parser/scanner.cpp), and [the directives](https://github.com/POV-Ray/povray/blob/bc2ce61dcae41e78db5d8e0acc8d75229ec8babd/source/parser/parser_tokenizer.cpp) (free, open source)
- [POVLANG.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FPOV%2FPOVLANG.TXT) and [QUICKREF.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FPOV%2FQUICKREF.TXT): the language of version 1.0, and a short reference, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- POV-Ray: [scenes that come with the program](https://github.com/POV-Ray/povray/tree/bc2ce61dcae41e78db5d8e0acc8d75229ec8babd/distribution/scenes)

## Original software

- [POV-Ray](https://www.povray.org/)

## Related formats

- [POV-Ray DF3 density file](../p/pov-ray-df3.md): density files that a scene can load
- [Polyray scene](../p/polyray-scene.md) and [Vivid scene](../v/vivid-scene.md): scene languages of other ray tracers of the time

## Technical specification

Capital and small letters are different. Comments are `// to the end of the line` and `/* ... */`.

| Part | Example |
|---|---|
| Object | `sphere { <0, 1, 2>, 2 texture { pigment { color rgb <1, 0, 0> } } }` |
| Solid geometry | `union`, `intersection`, `difference` and `merge` round several objects |
| Camera | `camera { location <0, 2, -3> look_at <0, 1, 2> }` |
| Light | `light_source { <2, 4, -3> color rgb 1 }` |
| Name for something | `#declare Red_Ball = sphere { ... }` |
| Other file | `#include "colors.inc"` |
| Choice and loop | `#if`, `#while`, `#for`, always closed with `#end` |
| Own command | `#macro Name(A, B) ... #end` |

A place or direction is written `<x, y, z>`. By default x points right, y up and z into the picture, a left-handed system. Angles are in degrees, and a turn also follows the left hand.

**Meshes.** `mesh` holds single triangles: `triangle { <...>, <...>, <...> }` or `smooth_triangle`, which has a normal after each corner. `mesh2` holds lists in a fixed order: first the points (`vertex_vectors`), normals and texture places, then the textures, then `face_indices` with three point numbers per face. Each list starts with its count, and the numbers start at 0.

## Open questions and notes

- POV-Ray grew out of [DKBTrace](../d/dkbtrace-scene.md) by David Kirk Buck and Aaron A. Collins.
- A program that wants to read any scene has to run the whole language. Other programs mostly only write the format. No independent complete reader was found or searched for.
- The RAW triangle files of the helper program RAW2POV are a different format.

## Sources

- Date: <https://en.wikipedia.org/wiki/POV-Ray>
- [the language](https://www.povray.org/documentation/3.7.0/r3_3.html)
- [all parts of a scene](https://www.povray.org/documentation/3.7.0/r3_4.html)
- [the part of the program that reads the words](https://github.com/POV-Ray/povray/blob/bc2ce61dcae41e78db5d8e0acc8d75229ec8babd/source/parser/scanner.cpp)
- [the directives](https://github.com/POV-Ray/povray/blob/bc2ce61dcae41e78db5d8e0acc8d75229ec8babd/source/parser/parser_tokenizer.cpp)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
