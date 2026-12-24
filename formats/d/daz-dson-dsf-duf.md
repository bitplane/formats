---
id: daz-dson-dsf-duf
name: "DAZ Studio DSON (DSF, DUF)"
also_known_as: ["Daz Scene Object Notation", "DSON Support File", "DSON User File", "Daz Scene Format"]
kinds: ["3D model or scene"]
extensions: ["dsf", "duf"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["DAZ 3D"]
first_released: "2012"
date_basis: "the specification's pages were written in 2012; it says that DAZ Studio 4.5 was the first to write files which follow it, and that version 0.5 of DAZ Studio 4.0.3 was never published"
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

# DAZ Studio DSON (DSF, DUF)

DSON is the file format of DAZ Studio, a program for posing and rendering figures, since its version 4.5. It is JSON text, often compressed. The maker, DAZ 3D, publishes the specification. A figure's mesh, bones, texture coordinates, morphs and materials are "assets" in support files (`.dsf`); a user file (`.duf`) holds a scene, a pose or a preset that points to these assets by their address.

## How to recognise it

- Compressed files begin with the gzip bytes `1F 8B`. Otherwise the file is JSON text and begins with `{`.
- The outer object has the keys `file_version` and `asset_info`, and one or more of `geometry_library`, `node_library`, `uv_set_library`, `modifier_library`, `image_library`, `material_library` and `scene`.

## Versions and variants

| Ending | Name | What it holds |
|---|---|---|
| `.dsf` | DSON Support File | shared assets; other files point into it, so it must stay at its place below the content folder |
| `.duf` | DSON User File | what the user opens: scenes, figures, poses, materials; no other file may point to its assets |

`file_version` is a text such as `0.6.0.0`. The specification read for this page is version 0.6.1.0. DAZ Studio 4.0.3 wrote version 0.5.0.0, which was not published. DAZ calls the DSF of that time "Daz Scene Format".

Before DSON the program wrote binary files: [DAZ Studio binary files (DAZ, DSO, DSD, DSV)](../d/daz-studio-binary-files.md). Fine detail of a morph stands in a separate file: [DAZ High Definition Morph (DHDM)](../d/daz-hd-morph-dhdm.md).

## What opens it

| Program | What it does |
|---|---|
| DAZ Studio | the original program |
| dufman (Python) | reads support and user files into Python objects |
| dsf-utils (Blender scripts) | imports and exports meshes, texture coordinates, morphs, bones and weights of support files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The maker's specification: [DSON File Format Specification](http://docs.daz3d.com/doku.php/public/dson_spec/start), with [the syntax](http://docs.daz3d.com/doku.php/public/dson_spec/format_description/syntax/start), [the file types](http://docs.daz3d.com/doku.php/public/dson_spec/format_description/file_types/start), [units and axes](http://docs.daz3d.com/doku.php/public/dson_spec/format_description/units_coordinate_systems/start) and [the addresses of assets](http://docs.daz3d.com/doku.php/public/dson_spec/format_description/asset_addressing/start)
- The maker's [list of the program's file endings](http://docs.daz3d.com/public/software/dazstudio/4/referenceguide/tech_articles/file_extensions/start)

## Samples

None recorded yet.

## Original software

DAZ Studio is offered by its maker, DAZ 3D.

## Related formats

- [Poser scene and library files (PZ3, CR2, PP2, PZ2 …)](../p/poser-files.md): the text files of Poser, from which many ideas come
- [Wavefront OBJ model and MTL material](../w/wavefront-obj.md)

## Technical specification

Lengths are centimetres, angles degrees, times seconds. The axes are right-handed with Y up.

**The outer object**, in this order:

| Key | What it holds |
|---|---|
| `file_version` | version of the format, as text |
| `asset_info` | `id` (the file's own address below the content folder, beginning with `/`), `type` (a hint such as `preset_pose`), `contributor`, `revision`, `modified` |
| `geometry_library` | meshes |
| `node_library` | bones, figures, cameras, lights |
| `uv_set_library` | texture coordinates |
| `modifier_library` | morphs and skin bindings |
| `image_library`, `material_library` | pictures and materials |
| `scene` | instances of assets with their settings: `nodes`, `uvs`, `modifiers`, `materials`, animations |

Assets are found by an address such as `/DAZ/Speedy/DefaultUV.dsf#speedyuv`: the path below the content folder, `#`, and the `id` of the asset. Special characters are written with `%` as in a web address.

Lists of numbers are objects with `count` and `values`.

**Mesh** (`geometry_library`):

| Key | What it holds |
|---|---|
| `type` | `polygon_mesh` or `subdivision_surface` |
| `vertices` | list of `[x, y, z]` |
| `polygon_groups` | names of the groups of faces |
| `polygon_material_groups` | names of the material groups |
| `polylist` | one list per face: number of the group, number of the material group, then 3 or 4 numbers of vertices |
| `default_uv_set` | address of the texture coordinates |

All numbers count from 0. Faces have no holes and never more than 4 corners.

**Texture coordinates** (`uv_set_library`): `uvs` holds `[u, v]` pairs. The first ones belong to the vertices with the same number. Where a face needs another pair for one of its corners, `polygon_vertex_indices` has an entry `[face, vertex, pair]`. The second number is the number of the vertex in the mesh, not the place of the corner in the face. dufman reads it in the same way.

**Bones** (`node_library`): `id`, `name`, `type` (`node`, `bone`, `figure`, `camera`, `light`), `parent`, `rotation_order` (such as `XYZ`), `center_point`, `end_point`, `orientation`, `rotation`, `translation`, `scale`, `general_scale`. The three-part values are given as one channel each for x, y and z, with their limits and the present value. Parents stand before their children.

**Morph** (in `modifier_library`): `vertex_count` of the mesh, and `deltas` with entries `[vertex, dx, dy, dz]` for the moved vertices only.

**Skin binding** (in `modifier_library`): the root `node`, the `geometry`, and `joints`. Each joint names its bone and has lists of `[vertex, weight]`: `node_weights` (one general map), or `local_weights` with a separate map for each axis, and `scale_weights`.

**Animation** (in `scene`): the address of a channel and `keys`, a list of times in seconds with their values, and if needed the kind of interpolation.

## Open questions and notes

- The specification calls the binary form "a zlib compressed version" of the text. Both readers opened for this page expect a gzip file, one of them by the bytes `1F 8B`.
- dsf-utils reads the text as Latin-1, dufman as UTF-8. The specification doesn't name an encoding on the pages opened here.

## Sources

- [dufman: file.py](https://github.com/MidnightArrowStudios/dufman-legacy/blob/55196925f95162f1a3c0b24373fa33afb78e2db4/dufman/file.py)
- [dufman: geometry.py](https://github.com/MidnightArrowStudios/dufman-legacy/blob/55196925f95162f1a3c0b24373fa33afb78e2db4/dufman/structs/geometry.py)
- [dufman: uv_set.py](https://github.com/MidnightArrowStudios/dufman-legacy/blob/55196925f95162f1a3c0b24373fa33afb78e2db4/dufman/structs/uv_set.py)
- [dsf-utils: dsf_io.py](https://github.com/millighost/dsf-utils/blob/17fe2c0259e6f116ed996d965e07ef2ebbdec91a/dsf_io.py)
- [dsf-utils: dsf_geom_load.py](https://github.com/millighost/dsf-utils/blob/17fe2c0259e6f116ed996d965e07ef2ebbdec91a/dsf_geom_load.py)
- [DSON: the outer object](http://docs.daz3d.com/doku.php/public/dson_spec/object_definitions/daz/start)
- [DSON: geometry](http://docs.daz3d.com/doku.php/public/dson_spec/object_definitions/geometry/start)
- [DSON: polygon](http://docs.daz3d.com/doku.php/public/dson_spec/object_definitions/polygon/start)
- [DSON: uv_set](http://docs.daz3d.com/doku.php/public/dson_spec/object_definitions/uv_set/start)
- [DSON: node](http://docs.daz3d.com/doku.php/public/dson_spec/object_definitions/node/start)
- [DSON: morph](http://docs.daz3d.com/doku.php/public/dson_spec/object_definitions/morph/start)
- [DSON: weighted_joint](http://docs.daz3d.com/doku.php/public/dson_spec/object_definitions/weighted_joint/start)
- [DSON: skin_binding](http://docs.daz3d.com/doku.php/public/dson_spec/object_definitions/skin_binding/start)
- [DSON: scene](http://docs.daz3d.com/doku.php/public/dson_spec/object_definitions/scene/start)
- [DSON: channel_animation](http://docs.daz3d.com/doku.php/public/dson_spec/object_definitions/channel_animation/start)
- [DSON: data types](http://docs.daz3d.com/doku.php/public/dson_spec/format_description/data_types/start)
- [DSON File Format Specification](http://docs.daz3d.com/doku.php/public/dson_spec/start)
- [the syntax](http://docs.daz3d.com/doku.php/public/dson_spec/format_description/syntax/start)
- [the file types](http://docs.daz3d.com/doku.php/public/dson_spec/format_description/file_types/start)
- [units and axes](http://docs.daz3d.com/doku.php/public/dson_spec/format_description/units_coordinate_systems/start)
- [the addresses of assets](http://docs.daz3d.com/doku.php/public/dson_spec/format_description/asset_addressing/start)
- [list of the program's file endings](http://docs.daz3d.com/public/software/dazstudio/4/referenceguide/tech_articles/file_extensions/start)
