---
id: stencilcraft
name: "StencilCraft project"
also_known_as: []
kinds: ["vector"]
extensions: ["stencilcraft"]
mime_types: ["application/vnd.stencilcraft+json"]
platforms: ["Windows", "macOS", "Linux"]
developers: ["Storytold (ArtCraft)"]
first_released: "2026"
date_basis: "sourced"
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

# StencilCraft project

The project format of StencilCraft, an open program for cutting machines. A file is one JSON text with the shapes, the layers, and the operations of the machine, such as cutting, drawing and folding. All measures are in millimetres.

## How to recognise it

A JSON object with a field `stencilcraft` that holds the name `stencilcraft` and a version.

## Versions and variants

Versions 2 and 3 are read; all others are refused. Version 3 is written only if the project needs it: for turned pictures, for cutting strategies, and for pictures as part of an operation.

## What opens it

| Program | What it does |
|---|---|
| [StencilCraft](https://github.com/storytold/stencilcraft) (Rust) | reads and writes; public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The shared library for StencilCraft files](https://github.com/storytold/craft-libs/blob/1fd98a766da9e9006a2068046a531899a016e1cc/crates/stencilcraft-format/src/lib.rs) and [its description](https://github.com/storytold/craft-libs/blob/1fd98a766da9e9006a2068046a531899a016e1cc/crates/stencilcraft-format/README.md): the outer form. The repository has instructions for AI assistants (`CLAUDE.md`, `AGENTS.md`), and some commits are marked as written with one.
- [StencilCraft's document](https://github.com/storytold/craft-libs/blob/1fd98a766da9e9006a2068046a531899a016e1cc/crates/stencilcraft-document/src/lib.rs) and [its operations](https://github.com/storytold/craft-libs/blob/1fd98a766da9e9006a2068046a531899a016e1cc/crates/stencilcraft-document/src/production.rs): every field.
- [The path library](https://github.com/linebender/kurbo/blob/da6747a941c96494e5a4a16962024045da4b5982/kurbo/src/bezpath.rs): how a path is kept.

## Samples

None recorded yet.

## Original software

- [StencilCraft on GitHub](https://github.com/storytold/stencilcraft), Apache licence.

## Related formats

- [DesignCraft document](../d/designcraft.md): by the same makers.

## Technical specification

**Fields of the object**

| Field | Content |
|---|---|
| `stencilcraft` | name and version |
| `board` | width and height of the mat |
| `kerf` | width of the cut, and whether it is used in exports |
| `layers` | name, visible, locked, and the numbers of the shapes |
| `shapes` | the shapes |
| `images` | the pictures |
| `operations` | what the machine does, in this order |
| `groups` | which shapes belong together |
| `next-shape-id` | the next free number |
| `board-setup`, `pages`, `guides`, `grid`, `snap`, `meta` | page, guide lines and notes; left out if they have their normal value |

The axis y points down.

**Shape.** A number, a path, whether it is hidden or locked, and settings for production. A text keeps its letters, font, size and layout beside the finished outline. A path is a list of steps: move, line, quadratic curve, cubic curve and close, each with its points.

**Picture.** A number, a name, the place, the size in millimetres, the turn in degrees about the centre (positive is clockwise), the size in pixels and the data as PNG in Base64. The unchanged original can be kept beside it. A project has at most 256 pictures.

**Operation.** Its kind is one of: cut, kiss cut, die cut, draw, score, engrave, perforate, print then cut, punch or guide. Its settings include power, speed, number of passes, focus, width of the cut, tabs and the tip of the tool.

## Open questions and notes

- The makers call the program very early work, so the fields may change.

## Sources

- [The shared library for StencilCraft files](https://github.com/storytold/craft-libs/blob/1fd98a766da9e9006a2068046a531899a016e1cc/crates/stencilcraft-format/src/lib.rs)
- [its description](https://github.com/storytold/craft-libs/blob/1fd98a766da9e9006a2068046a531899a016e1cc/crates/stencilcraft-format/README.md)
- [StencilCraft's document](https://github.com/storytold/craft-libs/blob/1fd98a766da9e9006a2068046a531899a016e1cc/crates/stencilcraft-document/src/lib.rs)
- [its operations](https://github.com/storytold/craft-libs/blob/1fd98a766da9e9006a2068046a531899a016e1cc/crates/stencilcraft-document/src/production.rs)
- [The path library](https://github.com/linebender/kurbo/blob/da6747a941c96494e5a4a16962024045da4b5982/kurbo/src/bezpath.rs)
