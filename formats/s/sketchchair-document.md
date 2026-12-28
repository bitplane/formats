---
id: sketchchair-document
name: "SketchChair document (SKCHR)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["skchr"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Diatom Studio"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification"]
---

# SketchChair document (SKCHR)

A chair drawn with SketchChair and built from flat parts that fit into each other. From it the program makes cutting patterns.

## How to recognise it

The file is XML and starts with `<SketchChairDoc version="`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [SketchChair](https://github.com/DiatomStudio/SketchChair/tree/66a54b31f9cad951ddd2c114e3bf6531d36fde9e) (Java, open, GPL 3 or later) | the program itself |

## Documentation

- [UITools.java](https://github.com/DiatomStudio/SketchChair/blob/66a54b31f9cad951ddd2c114e3bf6531d36fde9e/src/cc/sketchchair/core/UITools.java): writes the start of the file
- [SketchChair.java](https://github.com/DiatomStudio/SketchChair/blob/66a54b31f9cad951ddd2c114e3bf6531d36fde9e/src/cc/sketchchair/core/SketchChair.java): writes one chair

## Samples

None recorded yet.

## Original software

- [SketchChair](https://github.com/DiatomStudio/SketchChair/tree/66a54b31f9cad951ddd2c114e3bf6531d36fde9e), source with scripts for Windows, macOS and Linux

## Related formats

None known.

## Technical specification

A chair has among others the values `cloudID`, `slatSpacingX`, `materialWidth` and `scale`. The [TrID list](https://mark0.net/soft-trid-deflist-s.html) (18 files) also names slice planes, shapes and points: `SlicePlanes`, `SketchShapes`, `SketchPoint`.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [UITools.java](https://github.com/DiatomStudio/SketchChair/blob/66a54b31f9cad951ddd2c114e3bf6531d36fde9e/src/cc/sketchchair/core/UITools.java)
- [SketchChair.java](https://github.com/DiatomStudio/SketchChair/blob/66a54b31f9cad951ddd2c114e3bf6531d36fde9e/src/cc/sketchchair/core/SketchChair.java)
