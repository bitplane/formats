---
id: bzflag-world-bzw
name: "BZFlag world (BZW)"
also_known_as: ["BZW"]
kinds: ["3D model or scene"]
extensions: ["bzw"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["Chris Schoeneman"]
first_released: ">=1993"
date_basis: "sourced limit: the game was first released in 1993"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# BZFlag world (BZW)

Maps for the tank game BZFlag, as text. Mappers write them by hand or with an editor.

## How to recognise it

There is no mark. The file is a list of blocks such as `box`, `pyramid` or `base`, each closed by a line with `end`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| BZFlag | its server loads the map |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [BZFlag: manual page of the format](https://github.com/BZFlag-Dev/bzflag/blob/82e178ec7705657be7b7ae30c8c3927d6409c427/man/bzw.5.in)
- [Wikipedia: BZFlag](https://en.wikipedia.org/wiki/BZFlag)

## Samples

None recorded yet.

## Original software

- [BZFlag](https://www.bzflag.org/)

## Related formats

None known.

## Technical specification

A block starts with a line that has the name of the object. Each following line has a property and its values. The line `end` closes the block. Lines that start with `#` are comments.

| Object | Use |
|---|---|
| `world` | size of the map and height of the flags |
| `options` | settings for the server |
| `waterLevel` | water over the whole map |
| `material`, `dynamicColor`, `textureMatrix` | how surfaces look, also with changing colours and moving pictures |
| `physics` | surfaces that move or kill a tank |
| `transform` | a named movement |
| `box`, `pyramid`, `base`, `teleporter`, `link` | the classic objects |
| `meshbox`, `meshpyr`, `arc`, `cone`, `sphere`, `tetra` | shapes that become meshes |
| `mesh` | free shapes |
| `define`, `group` | a set of objects to use several times; `define` ends with `enddef` |
| `weapon`, `zone` | shots fired by the map; places for flags and starting tanks |

The value for the size of the world is half the length of a side: the default 400 gives a map of 800 by 800.

A **mesh** has lines `vertex`, `normal` and `texcoord`, which count from 0. Points in `inside` and `outside` lines tell the game which side is solid. Each `face` has its own lines `vertices`, `normals` and `texcoords` with numbers from those lists, and ends with `endface`.

Materials, colours, texture movements and physics have to stand before the objects that use them.

## Open questions and notes

The 3D shapes such as `mesh` came later than the plain blocks; the version wasn't looked up. The parser of the game was not opened for this page.

## Sources

- [BZFlag: manual page of the format](https://github.com/BZFlag-Dev/bzflag/blob/82e178ec7705657be7b7ae30c8c3927d6409c427/man/bzw.5.in)
- [Wikipedia: BZFlag](https://en.wikipedia.org/wiki/BZFlag)
