---
id: valve-map-format-vmf
name: "Valve Map Format (VMF)"
also_known_as: ["Valve Hammer Editor map", "Source engine map source"]
kinds: ["3D model or scene"]
extensions: ["vmf", "vmx"]
mime_types: []
platforms: ["Windows"]
developers: ["Valve"]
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
needs: ["date", "documentation", "samples"]
---

# Valve Map Format (VMF)

The working file of the map editor Hammer for games on the Source engine, such as Half-Life 2. It is text. It holds the map as solid bodies bounded by planes, with terrain surfaces, lights and other objects. A compiler turns it into the BSP file that the game loads.

## How to recognise it

A text file that begins with a block of the name `versioninfo` or `world`. Each block is a name, then `{`, lines with two quoted strings, and `}`. The planes of the solids stand in lines such as `"plane" "(0 0 64) (0 128 64) (128 128 64)"`.

## Versions and variants

- **vmx:** the ending that the library Sledge.Formats gives as a second one for the same text.
- Older editors of the family wrote [Worldcraft Rich Map Format (RMF)](../w/worldcraft-rmf.md) and a simpler map text.

## What opens it

| Program | What it does |
|---|---|
| [Source SDK](https://github.com/ValveSoftware/source-sdk-2013/blob/20709ee115380dea9bdab5da70243262d25ae1dd/src/utils/vbsp/map.cpp) (C++) | Valve's own map compiler; reads it |
| [Sledge.Formats](https://github.com/LogicAndTrick/sledge-formats/blob/5cceb2eeb3ba3f6251db0481548efa6ce72e9dba/Sledge.Formats.Map/Formats/HammerVmfFormat.cs) (C#) | reads and writes it; no terrain surfaces |
| [source-vmf](https://github.com/LaVashikk/SourceRS/blob/05275d6545f0156814f9a7409d85d1f061d7c420/crates/source-vmf/README.md) (Rust) | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [map.cpp](https://github.com/ValveSoftware/source-sdk-2013/blob/20709ee115380dea9bdab5da70243262d25ae1dd/src/utils/vbsp/map.cpp), [disp_vbsp.cpp](https://github.com/ValveSoftware/source-sdk-2013/blob/20709ee115380dea9bdab5da70243262d25ae1dd/src/utils/vbsp/disp_vbsp.cpp) and [chunkfile.cpp](https://github.com/ValveSoftware/source-sdk-2013/blob/20709ee115380dea9bdab5da70243262d25ae1dd/src/public/chunkfile.cpp) in Valve's Source SDK: the reading side of the compiler
- [VMF objects](https://github.com/LogicAndTrick/sledge-formats/blob/5cceb2eeb3ba3f6251db0481548efa6ce72e9dba/Sledge.Formats.Map/Formats/VmfObjects/VmfSide.cs) in Sledge.Formats
- [source-vmf](https://github.com/LaVashikk/SourceRS/blob/05275d6545f0156814f9a7409d85d1f061d7c420/crates/source-vmf/src/vmf/file.rs): all blocks as Rust structures

Valve's wiki has a page on the format. The wiki asks for a bot check, so it was not opened for this page.

## Samples

The repository of [source-vmf](https://github.com/LaVashikk/SourceRS/blob/05275d6545f0156814f9a7409d85d1f061d7c420/crates/source-vmf/README.md) has maps in the folder `vmf_examples`. They were not opened.

## Original software

Valve Hammer Editor 4, the map editor of the Source SDK.

## Related formats

- [Worldcraft Rich Map Format (RMF)](../w/worldcraft-rmf.md) and [J.A.C.K. map (JMF)](../j/jackhammer-map-jmf.md), files of earlier and other editors
- [Quake and Half-Life map (BSP 29 and 30)](../q/quake-bsp.md), the ancestor of the compiled map
- [Valve Texture Format](../v/valve-texture-format.md), the pictures that the materials use
- [Valve studiomdl data (SMD, VTA)](../v/valve-studiomdl-data-smd.md), source text of the models

## Technical specification

### Text

- A block is a name and then its content between `{` and `}`. The content is lines of a key and a value, and further blocks.
- Keys and values stand in double quotes. There is no sign for a quote inside a string; Sledge.Formats writes a backquote in its place.
- A comment begins with `//`.
- The same key or the same kind of block may come several times.

### Blocks at the top

| Block | Content |
|---|---|
| `versioninfo` | `editorversion`, `editorbuild`, `mapversion`, `formatversion` (100), `prefab` |
| `visgroups` | groups that the editor can hide: nested `visgroup` blocks with `name`, `visgroupid` and `color` |
| `viewsettings` | grid and snapping of the editor |
| `world` | the fixed part of the map: keys of the world, then its solids |
| `entity` | one object of the game; as many blocks as there are objects |
| `cameras` | `activecamera` and `camera` blocks with `position` and `look` |
| `cordon` or `cordons` | boxes that limit what is compiled, with `mins` and `maxs` |

Valve's compiler reads only `world` and `entity` and passes over the rest.

### World and entity

Both have an `id`, a `classname` such as `worldspawn`, and the keys of that class. Inside them can stand:

| Block | Content |
|---|---|
| `solid` | a body bounded by planes |
| `hidden` | a wrapper round a hidden solid or entity |
| `group` | a group with its own `id` |
| `editor` | `color`, `groupid`, `visgroupid` and other marks for the editor only |
| `connections` | what the object sets off in others |

In `connections` the key is the name of an event. The value has five parts: target, input, parameter, delay in seconds, and how many times it may fire, −1 for no limit. The parts are divided by the character 0x1B or, in other files, by commas.

### Solid and side

A `solid` has an `id` and one `side` block per face. The body is what lies behind all planes.

| Key in `side` | Meaning |
|---|---|
| `plane` | three points `(x y z) (x y z) (x y z)`, clockwise seen from outside |
| `material` | name of the material |
| `uaxis`, `vaxis` | `[x y z shift] scale`: direction of the picture's axis, its shift in picture points, and world units per picture point |
| `rotation` | turn of the picture as the editor shows it |
| `lightmapscale` | world units per point of the light map |
| `smoothing_groups` | 32 bits; faces that share a bit are shaded as one |

For the points p0, p1, p2 the compiler takes (p0 − p1) × (p2 − p1) as the direction that points out of the body. The corners of the face are not stored. They follow from cutting the planes with one another.

### Terrain

A side with four corners can hold a block `dispinfo`. It turns the face into a grid of (2^power + 1) × (2^power + 1) points.

| Key or block | Meaning |
|---|---|
| `power` | 2, 3 or 4 |
| `startposition` | `[x y z]`; the corner of the face nearest to it is corner 0 |
| `flags` | a number |
| `elevation` | a shift of the whole surface along the face's direction |
| `normals` | a direction of three numbers per point |
| `distances` | how far the point moves along its direction |
| `offsets` | a shift of three numbers per point |
| `offset_normals` | three numbers per point |
| `alphas` | one number per point: opacity, for materials of two pictures |
| `triangle_tags` | two numbers per square, one for each triangle |
| `allowed_verts` | which points of the grid may be used |

The grid blocks have a line for each row, with the keys `row0`, `row1` and so on. The rows are counted from corner 0 towards corner 1. In a row the points go from there towards the opposite side, so the first row runs from corner 0 to corner 3.

A point is: point on the flat face + `offsets` + `normals` × `distances`. The published compiler doesn't use `elevation` and `offset_normals`.

The bits of a number in `triangle_tags`: 1 can be walked on, 8 can be built on, 64 taken out. The bits 2 and 16 say that the mapper has set the first two by hand; 4 and 32 are then the values.

## Open questions and notes

- The compiler reads `contents` and `flags` in a side as well. They are added to those of the material.
- Whether Hammer applies `elevation` itself when it writes the points isn't clear from the sources read.
- Still to find: date of the first editor that wrote it
- Still to find: the pages of Valve's wiki

## Sources

- Date: no source
- [Source SDK: map.cpp](https://github.com/ValveSoftware/source-sdk-2013/blob/20709ee115380dea9bdab5da70243262d25ae1dd/src/utils/vbsp/map.cpp), [disp_vbsp.cpp](https://github.com/ValveSoftware/source-sdk-2013/blob/20709ee115380dea9bdab5da70243262d25ae1dd/src/utils/vbsp/disp_vbsp.cpp), [builddisp.cpp](https://github.com/ValveSoftware/source-sdk-2013/blob/20709ee115380dea9bdab5da70243262d25ae1dd/src/public/builddisp.cpp), [chunkfile.cpp](https://github.com/ValveSoftware/source-sdk-2013/blob/20709ee115380dea9bdab5da70243262d25ae1dd/src/public/chunkfile.cpp), [bspfile.h](https://github.com/ValveSoftware/source-sdk-2013/blob/20709ee115380dea9bdab5da70243262d25ae1dd/src/public/bspfile.h)
- [Sledge.Formats: HammerVmfFormat.cs](https://github.com/LogicAndTrick/sledge-formats/blob/5cceb2eeb3ba3f6251db0481548efa6ce72e9dba/Sledge.Formats.Map/Formats/HammerVmfFormat.cs), [VmfSide.cs](https://github.com/LogicAndTrick/sledge-formats/blob/5cceb2eeb3ba3f6251db0481548efa6ce72e9dba/Sledge.Formats.Map/Formats/VmfObjects/VmfSide.cs), [SerialisedObjectFormatter.cs](https://github.com/LogicAndTrick/sledge-formats/blob/5cceb2eeb3ba3f6251db0481548efa6ce72e9dba/Sledge.Formats/Valve/SerialisedObjectFormatter.cs)
- [source-vmf: README](https://github.com/LaVashikk/SourceRS/blob/05275d6545f0156814f9a7409d85d1f061d7c420/crates/source-vmf/README.md), [world.rs](https://github.com/LaVashikk/SourceRS/blob/05275d6545f0156814f9a7409d85d1f061d7c420/crates/source-vmf/src/vmf/world.rs), [entities.rs](https://github.com/LaVashikk/SourceRS/blob/05275d6545f0156814f9a7409d85d1f061d7c420/crates/source-vmf/src/vmf/entities.rs), [regions.rs](https://github.com/LaVashikk/SourceRS/blob/05275d6545f0156814f9a7409d85d1f061d7c420/crates/source-vmf/src/vmf/regions.rs)
- [source-vmf](https://github.com/LaVashikk/SourceRS/blob/05275d6545f0156814f9a7409d85d1f061d7c420/crates/source-vmf/src/vmf/file.rs)
