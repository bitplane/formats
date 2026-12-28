---
id: genesis3d-actor
name: "Genesis3D actor (ACT)"
also_known_as: []
kinds: ["3D model or scene", "animation"]
extensions: ["act", "bdy", "mot"]
mime_types: []
platforms: ["Windows"]
developers: ["Eclipse Entertainment", "WildTangent"]
first_released: "<=1999"
date_basis: "sourced limit: [Genesis.h](https://github.com/RealityFactory/Genesis3D/blob/f85b288ff54873e93879791ee9eb1367a311909f/Genesis.h), which dates the code of Genesis3D to 25 March 1999"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Genesis3D actor (ACT)

A figure for games made with the Genesis3D engine: its body, its bones, its pictures and its movements in one file.

## How to recognise it

The file is a small file system. Its header has the mark `VF00`. Inside, the part called `Header` starts with `ACTR` and the version `F1`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Genesis3D](https://github.com/RealityFactory/Genesis3D/tree/f85b288ff54873e93879791ee9eb1367a311909f) (C, open) | the engine; reads and writes the files |
| [ActView](https://github.com/RealityFactory/ActView/tree/e9be2ebf7bc8d607e6369dc5e93da7be2662a429) (open) | shows them |

## Documentation

- [actor.c](https://github.com/RealityFactory/Genesis3D/blob/f85b288ff54873e93879791ee9eb1367a311909f/Actor/actor.c): the actor file
- [body.c](https://github.com/RealityFactory/Genesis3D/blob/f85b288ff54873e93879791ee9eb1367a311909f/Actor/body.c): the body
- [motion.c](https://github.com/RealityFactory/Genesis3D/blob/f85b288ff54873e93879791ee9eb1367a311909f/Actor/motion.c): the movements
- [fsvfs.c](https://github.com/RealityFactory/Genesis3D/blob/f85b288ff54873e93879791ee9eb1367a311909f/VFile/fsvfs.c): the small file system

## Samples

None recorded yet.

## Original software

- [Reality Factory 0.55](https://archive.org/details/realityfactory055) (2001) at the Internet Archive, a game maker built on Genesis3D

## Related formats

- [Genesis3D texture library](../g/genesis3d-texture-library.md): pictures for the same engine

## Technical specification

An actor has the parts `Header`, `Body` and `Motions`. The body has a part `Geometry`, which starts with `BOD^`, and a folder `Bitmaps`. A movement starts with `MOTN` if it is text and `MTNB` if it is binary.

## Open questions and notes

None recorded yet.

## Sources

- [actor.c](https://github.com/RealityFactory/Genesis3D/blob/f85b288ff54873e93879791ee9eb1367a311909f/Actor/actor.c)
- [body.c](https://github.com/RealityFactory/Genesis3D/blob/f85b288ff54873e93879791ee9eb1367a311909f/Actor/body.c)
- [motion.c](https://github.com/RealityFactory/Genesis3D/blob/f85b288ff54873e93879791ee9eb1367a311909f/Actor/motion.c)
- [fsvfs.c](https://github.com/RealityFactory/Genesis3D/blob/f85b288ff54873e93879791ee9eb1367a311909f/VFile/fsvfs.c)
