---
id: blockbench-project-bbmodel
name: "Blockbench project (BBMODEL)"
also_known_as: ["Blockbench 3D Model", "bbmodel"]
kinds: ["3D model or scene", "animation"]
extensions: ["bbmodel"]
mime_types: ["model/vnd.blockbench.bbmodel"]
platforms: ["Windows", "macOS", "Linux", "Web"]
developers: ["JannisX11"]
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
needs: ["samples", "date"]
---

# Blockbench project (BBMODEL)

Blockbench is a free editor for models made of boxes, mostly for the game Minecraft, and for simple meshes. BBMODEL is its project file: JSON with the shapes, the tree of groups, the textures and the animations. For games the program exports other formats. Its makers say that BBMODEL is meant for the program's own use and may change.

## How to recognise it

- JSON whose outer object begins with `meta`; that has `format_version` and `model_format`.
- A file can also be compressed. Then it begins with the text `<lz>`.

## Versions and variants

`format_version` follows the version of the program. Changes that matter for a reader:

| Version | Change |
|---|---|
| 3.2 | rotation of groups about z has the other sign from here on |
| 4.5 | before it, `shade` set to false in a model with box textures also meant a mirrored texture |
| 4.9 | size of the texture grid is given for each texture (`uv_width`, `uv_height`) in some kinds of models |
| 4.10 | relative paths of textures start in the folder of the file; before it they were one step off |
| 5.0 | groups are in a list `groups`, and `outliner` holds only the tree; signs of animated positions on x and rotations on x and y were changed |

Very old files have `cubes` in place of `elements`.

## What opens it

| Program | What it does |
|---|---|
| Blockbench | opens and writes it |
| [blender_bbmodel](https://github.com/gandous/blender_bbmodel) | independent importer for Blender of 2021; boxes, textures and turning movements |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The maker's page about the format, with the changes: [The .bbmodel format](https://www.blockbench.net/wiki/docs/bbmodel). It says that there is no complete specification
- The program's reader and writer: [bbmodel.js](https://github.com/JannisX11/blockbench/blob/a9603c8f144de07ef2fad03102fe0ef648ff014e/js/formats/bbmodel.js); fields of a box: [cube.js](https://github.com/JannisX11/blockbench/blob/a9603c8f144de07ef2fad03102fe0ef648ff014e/js/outliner/types/cube.js); of a mesh: [mesh.js](https://github.com/JannisX11/blockbench/blob/a9603c8f144de07ef2fad03102fe0ef648ff014e/js/outliner/types/mesh.js); of a keyframe: [keyframe.js](https://github.com/JannisX11/blockbench/blob/a9603c8f144de07ef2fad03102fe0ef648ff014e/js/animations/keyframe.js)

## Samples

None recorded yet.

## Original software

- [Blockbench](https://www.blockbench.net/)

## Related formats

- [Mine-imator project, object and model](../m/mine-imator-files.md) – block models of an animation program
- [Techne model](../t/techne-model.md): a plug-in imports it

## Technical specification

| Key | Content |
|---|---|
| `meta` | `format_version`, `model_format` (which game or kind of model the project is for), `box_uv` |
| `resolution` | `width` and `height` of the texture grid; 16 if missing |
| `elements` | the shapes, each with `type` and `uuid` |
| `groups` | from 5.0: the groups (bones) with name, origin, rotation |
| `outliner` | the tree: a text is the `uuid` of a shape, an object is a group with `children` |
| `textures` | name, paths, and `source`, the picture as a data address in Base64 |
| `animations` | with `animators` by `uuid` of the group, and their keyframes |
| `display` | positions in the hand, on the head and so on, for Minecraft items |

**Box** (type `cube`). `from` and `to` are two opposite corners. `origin` is the point for `rotation`, which has three angles in degrees for x, y and z. `inflate` makes the box larger on all sides without changing the texture. `faces` has an entry for `north`, `east`, `south`, `west`, `up` and `down`, with `uv` (two corners on the texture as x1, y1, x2, y2, counted from the top left in the units of `resolution`), `texture` and `rotation`. With `box_uv` the six places on the texture follow from `uv_offset` and the size of the box.

**Mesh** (type `mesh`). `vertices` is an object: a short name for each vertex with its three coordinates. `faces` is an object too; each face lists the names of its vertices and a texture coordinate for each name.

**Keyframe.** `channel` (such as rotation, position, scale), `time`, `interpolation`, and `data_points` with x, y and z, which can be numbers or formulas as text. Bezier handles are there only with that interpolation.

## Open questions and notes

- The order in which the angles are applied depends on `model_format`. Blockbench's own default is ZYX.
- The independent importer agrees on boxes, faces, the tree and the rotation keyframes. It reads only files with one place per face (`faces`), no meshes.

## Sources

- [The .bbmodel format](https://www.blockbench.net/wiki/docs/bbmodel)
- [bbmodel.js](https://github.com/JannisX11/blockbench/blob/a9603c8f144de07ef2fad03102fe0ef648ff014e/js/formats/bbmodel.js)
- [cube.js](https://github.com/JannisX11/blockbench/blob/a9603c8f144de07ef2fad03102fe0ef648ff014e/js/outliner/types/cube.js)
- [mesh.js](https://github.com/JannisX11/blockbench/blob/a9603c8f144de07ef2fad03102fe0ef648ff014e/js/outliner/types/mesh.js)
- [keyframe.js](https://github.com/JannisX11/blockbench/blob/a9603c8f144de07ef2fad03102fe0ef648ff014e/js/animations/keyframe.js)
- [import_bbmodel.py in blender_bbmodel](https://github.com/gandous/blender_bbmodel/blob/5c93356b9741077b491b9bd3ac2e393e3a00d6e8/import_bbmodel.py)
- [format.ts](https://github.com/JannisX11/blockbench/blob/a9603c8f144de07ef2fad03102fe0ef648ff014e/js/io/format.ts)
