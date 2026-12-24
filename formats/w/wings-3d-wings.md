---
id: wings-3d-wings
name: "Wings 3D model"
also_known_as: ["WINGS"]
kinds: ["3D model or scene"]
extensions: ["wings"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Björn Gustavsson", "Dan Gudmundsson"]
first_released: "<=2001"
date_basis: "sourced limit: the year of the program's first release"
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

# Wings 3D model

Wings 3D is a free modelling program written in the language Erlang. Its files are a short header and one Erlang value, stored in the form in which Erlang programs send values to each other. The value describes each object as a "winged edge" net: every edge knows its two points, its two faces and the four edges next to it.

## How to recognise it

The file starts with the text `#!WINGS-1.0`, then the bytes `0D 0A 1A 04`.

## Versions and variants

| First parts of the value | Written by |
|---|---|
| `{wings,0,...}` | programs before 0.80; no longer read |
| `{wings,1,...}` | programs before 0.92; no longer read |
| `{wings,2,...}` | all later programs |

Within the last form, versions before 0.98.15 stored colours and texture coordinates of an edge differently (see below).

## What opens it

| Program | What it does |
|---|---|
| Wings 3D | reads and writes the files; free, open source |
| blender_io_scene_wings | reads and writes the files in Blender; from 2011, not maintained |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The program's own reader and writer: [wings_ff_wings.erl](https://github.com/dgud/wings/blob/80bfe29801de7baeced09c4c52d616d9c7c05c40/src/wings_ff_wings.erl).
- An independent reader in Python: [import_wings.py](https://github.com/kayosiii/blender_io_scene_wings/blob/f7cda62af912b574e51e505d7177f5b34f417458/io_scene_wings/import_wings.py).
- The systems it can be built for: [README](https://github.com/dgud/wings/blob/80bfe29801de7baeced09c4c52d616d9c7c05c40/README.md).
- How Erlang writes its values: [External Term Format](https://www.erlang.org/doc/apps/erts/erl_ext_dist.html) in the Erlang documentation.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

### Header

| Offset | Size | Meaning |
|---|---|---|
| 0 | 11 | `#!WINGS-1.0` |
| 11 | 4 | `0D 0A 1A 04` |
| 15 | 4 | number of bytes that follow, high byte first |
| 19 | ... | the Erlang value |

The value is in Erlang's external term format. Its first byte is 131. If the second byte is 80, the rest is packed: a 32-bit length of the unpacked data, high byte first, and then the data packed with zlib.

### Value

    {wings, 2, {Shapes, Materials, Properties}}

Each shape is

    {object, Name, {winged, Edges, Faces, Vertices, HardEdges}, Properties}

Edges, faces and vertices have no numbers of their own; they are counted from 0 in the order of the list.

- **Vertices:** each is a list with a block of 24 bytes: x, y and z as 64-bit floats, high byte first.
- **Faces:** each is a list, empty for the standard material or with `{material, Name}`. The points of a face are not stored here; they follow from the edges.
- **Edges:** each is a list with the item below, and possibly colours and texture coordinates.
- **Hard edges:** the numbers of the edges that are shown sharp.

### Edge

    {edge, Va, Vb, Lf, Rf, Ltpr, Ltsu, Rtpr, Rtsu}

| Part | Meaning |
|---|---|
| `Va`, `Vb` | the vertices at the start and the end |
| `Lf`, `Rf` | the faces to the left and the right |
| `Ltpr`, `Ltsu` | the edges before and after this one around the left face |
| `Rtpr`, `Rtsu` | the same around the right face |

| Further item | Contents |
|---|---|
| `uv_lt`, `uv_rt` | texture coordinates for the left and right face, two 64-bit floats |
| `color_lt`, `color_rt` | colours for the left and right face, three 32-bit floats |
| `uv` | before 0.98.15: both pairs of texture coordinates in one block, four 64-bit floats |
| `color` | before 0.98.15: both colours in one block, six 64-bit floats |

All are stored high byte first.

### Properties of an object

`state` is `locked`, `hidden` or `hidden_locked`. `mirror_face` names a face at which the object is mirrored, `holes` lists faces that count as holes, and `num_hidden_faces` tells how many faces are hidden.

### Materials and pictures

A material is a name with a list of properties; under `maps` it names pictures by number. The pictures are listed in the properties of the whole file under `images`. A picture is either only the name of an outside file, or it has `width`, `height`, `samples_per_pixel`, `mask_size` and `pixels`. The pixels have one byte for each sample, start with the lowest line and have no padding.

| `samples_per_pixel` | Kind |
|---|---|
| 1 | grey, or opacity if `mask_size` is 1 |
| 2 | grey and opacity |
| 3 | red, green, blue |
| 4 | red, green, blue, opacity |

The properties of the file also hold the lights, stored views, stored selections and the palette.

## Open questions and notes

- A copy of the program opens a file only if the length in the header fits the rest of the file exactly.

## Sources

- Date: <https://en.wikipedia.org/wiki/Wings_3D>
- [wings_ff_wings.erl](https://github.com/dgud/wings/blob/80bfe29801de7baeced09c4c52d616d9c7c05c40/src/wings_ff_wings.erl)
- [import_wings.py](https://github.com/kayosiii/blender_io_scene_wings/blob/f7cda62af912b574e51e505d7177f5b34f417458/io_scene_wings/import_wings.py)
- [External Term Format](https://www.erlang.org/doc/apps/erts/erl_ext_dist.html)
