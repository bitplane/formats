---
id: genesis3d-level
name: "Genesis3D level (3DT)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["3dt"]
mime_types: []
platforms: ["Windows"]
developers: ["Eclipse Entertainment", "WildTangent"]
first_released: "<=1999"
date_basis: "sourced limit: the [source of the editor](https://github.com/RealityFactory/Fusion2/tree/bcd8527d97ae82d4868679f5f39adaae47b7d4ca) names 25 March 1999 for the release of Genesis3D"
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

# Genesis3D level (3DT)

A level in the form in which the editor of the Genesis3D game engine keeps it, before it is compiled for the game.

## How to recognise it

The file is text. It starts with the word `3dtVersion` and a version number.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Genesis3D Level Editor](https://github.com/RealityFactory/Fusion2/tree/bcd8527d97ae82d4868679f5f39adaae47b7d4ca) (Fusion 2; source on GitHub, Genesis3D Public License) | the editor itself |

## Documentation

- [Parse3dt.cpp](https://github.com/RealityFactory/Fusion2/blob/bcd8527d97ae82d4868679f5f39adaae47b7d4ca/Parse3dt.cpp): how the words are read
- [level.cpp](https://github.com/RealityFactory/Fusion2/blob/bcd8527d97ae82d4868679f5f39adaae47b7d4ca/level.cpp): the order of the parts

## Samples

None recorded yet.

## Original software

- [source of the level editor](https://github.com/RealityFactory/Fusion2/tree/bcd8527d97ae82d4868679f5f39adaae47b7d4ca)

## Related formats

- [Genesis3D actor (ACT)](../g/genesis3d-actor.md): figures for the same engine
- [Genesis3D texture library](../g/genesis3d-texture-library.md): pictures for the same engine

## Technical specification

The file is a row of words, texts in quotes and numbers. After the version come the places of the textures and other folders (`TextureLib`, `HeadersDir`, `ActorsDir`), then the blocks and the objects of the level (`Class`, `CEntity`), the `Sky`, the choices for compiling (`CompileInfo`, with light, visibility and `Bsp`), and the grid and cameras of the editor.

## Open questions and notes

None recorded yet.

## Sources

- [Parse3dt.cpp](https://github.com/RealityFactory/Fusion2/blob/bcd8527d97ae82d4868679f5f39adaae47b7d4ca/Parse3dt.cpp)
- [level.cpp](https://github.com/RealityFactory/Fusion2/blob/bcd8527d97ae82d4868679f5f39adaae47b7d4ca/level.cpp)
