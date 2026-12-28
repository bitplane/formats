---
id: panda3d-egg
name: "Panda3D egg"
also_known_as: ["egg file"]
kinds: ["3D model or scene", "animation"]
extensions: ["egg"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["Disney"]
first_released: "<=2002"
date_basis: "sourced limit: the year Panda3D became free software"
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

# Panda3D egg

An egg file is the readable model file of Panda3D, a game engine that began at Disney and is now free software. Converters turn the files of modelling programs into eggs, and tools change them as text. For the finished game they are turned into the engine's binary format, `.bam`.

## How to recognise it

A text file with entries such as `<CoordinateSystem> { Z-Up }`, `<VertexPool> name {` and `<Polygon> {`. There is no mark at the start.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Panda3D | loads egg files and has the tools for them, among them `egg2bam` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [eggSyntax.txt](https://github.com/panda3d/panda3d/blob/aeac4c5e93afe23ba13d9ddb415e8909bd04c87e/panda/src/doc/eggSyntax.txt): the syntax, described by the makers of the engine
- [Panda3D, at Wikipedia](https://en.wikipedia.org/wiki/Panda3D): the history

## Samples

- [Models of Panda3D](https://github.com/panda3d/panda3d/tree/d1beb23cf6a1e598c19ee6ed4b4e0e87bce09c40/models): files such as [`box.egg`](https://github.com/panda3d/panda3d/blob/d1beb23cf6a1e598c19ee6ed4b4e0e87bce09c40/models/box.egg), [`environment.egg`](https://github.com/panda3d/panda3d/blob/d1beb23cf6a1e598c19ee6ed4b4e0e87bce09c40/models/environment.egg) and the font [`cmr12.egg`](https://github.com/panda3d/panda3d/blob/d1beb23cf6a1e598c19ee6ed4b4e0e87bce09c40/models/cmr12.egg)

## Original software

- [Panda3D 1.10.0](https://archive.org/details/panda3d-1.10.0.tar) (January 2019): development kit for Windows, macOS and Ubuntu
- [Panda3D 1.10.12](https://archive.org/details/panda-3-d-sdk-1.10.12): development kit
- [Panda3D 1.10.13](https://archive.org/details/panda3d-sdk-1.10.13): development kit

## Related formats

None known.

## Technical specification

**Entries.** Everything has the form `<Kind> name { content }`. Upper and lower case do not matter in the kind. The name may be missing. `//` starts a comment to the end of the line, and `/*` … `*/` encloses one.

| Entry | Meaning |
|---|---|
| `<CoordinateSystem>` | `Y-up` (the default), `Z-up`, or either with `-left` for a left-handed system |
| `<Texture>`, `<TRef>` | a picture with its settings, and the use of it |
| `<Material>`, `<MRef>` | the same for a material |
| `<VertexPool>` | a list of `<Vertex>` entries |
| `<Vertex>` | number, then x, y, z and possibly w; `<UV>`, `<Normal>`, `<RGBA>` inside; `<Dxyz>` for a named change of shape |
| `<Polygon>` | with `<VertexRef>`, a list of vertex numbers and the pool they come from |
| `<Group>`, `<Instance>` | the tree of the scene |
| `<Joint>` | a bone; its `<VertexRef>` entries name the vertices it moves, with a `membership` |
| `<Dart>` | makes a group a figure with bones |
| `<Table>`, `<Bundle>` | the animations |

**Vertices.** If the numbers are left out, they count from 1. All positions are in the space of the whole file, not of the group they stand in.

**Polygons.** The corners run counter-clockwise when seen from the front.

**Transformations.** `<Transform>` holds steps such as `<Translate>`, `<Rotate>`, `<Scale>` and `<Matrix4>`, applied in the order of the file. `<Matrix4>` has 16 numbers, row by row.

**Animation.** An `<Xfm$Anim>` entry has a row of numbers for each frame. `contents` tells what the columns are: `i j k` scale, `a b c` shear, `r p h` rotation by roll, pitch and heading, `x y z` the move. `order` tells in which order they are applied, `srpht` if it is missing, and `fps` how many frames make a second, 24 if it is missing. `<Xfm$Anim_S$>` has a table for each column instead. `<S$Anim>` moves a named change of shape.

## Open questions and notes

- No second description or independent reader was searched for.

## Sources

- Date: <https://en.wikipedia.org/wiki/Panda3D>
- [eggSyntax.txt](https://github.com/panda3d/panda3d/blob/aeac4c5e93afe23ba13d9ddb415e8909bd04c87e/panda/src/doc/eggSyntax.txt)
- [Panda3D, at Wikipedia](https://en.wikipedia.org/wiki/Panda3D)
