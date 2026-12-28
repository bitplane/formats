---
id: live-for-speed-cmx
name: "Live for Speed model (CMX)"
also_known_as: ["LFSCMX"]
kinds: ["3D model or scene"]
extensions: ["cmx"]
mime_types: []
platforms: ["Windows"]
developers: ["Scawen Roberts", "Eric Bailey", "Victor van Vlaardingen"]
first_released: "2004"
date_basis: "sourced: the date of the maker's specification"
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

# Live for Speed model (CMX)

A car or a race track, exported from the racing simulation Live for Speed as a mesh of triangles. The makers gave such files out with their CMX Viewer.

## How to recognise it

`4C 46 53 43 4D 58` ("LFSCMX") at the start. The byte at offset 8 is the version, 0 in the only one described.

## Versions and variants

Version 0 of 12 April 2004 is the only one known. Its files hold either a car or a track.

## What opens it

| Program | What it does |
|---|---|
| CMX Viewer (Windows) | the makers' own viewer. No copy was found |
| [vasa-projekt](https://github.com/laadiim/vasa-projekt/blob/1e62bac5a685cf891f89f217fed750d2f3060475/SlimDXRenderer/ReaderCmx.cs) (C#, source) | reads car models. A student project, not a finished program |

None of them was run for this page.

## Documentation

- [CMX version 0](https://www.lfs.net/?page=CMX), the makers' specification. Their [page for programmers](https://www.lfs.net/programmer) doesn't list it
- [vasa-projekt: a reader in C#, from a study project](https://github.com/laadiim/vasa-projekt/blob/1e62bac5a685cf891f89f217fed750d2f3060475/SlimDXRenderer/ReaderCmx.cs)

## Samples

None were found. The makers allow the models that came with the viewer to be loaded into other software for rendering only, not in another racing simulator and not for trade.

## Original software

- Live for Speed, by the three people named above, and its CMX Viewer. The viewer is neither on the makers' [page of downloads](https://www.lfs.net/downloads) nor in their [archive](https://www.lfs.net/archive)

## Related formats

- [CMX](../c/cmx.md): an unrelated format with the same ending

## Technical specification

This follows the makers' specification. Numbers are little-endian. A position is a 32-bit whole number, where 65536 is one metre.

| Offset | Size | Contents |
|---|---|---|
| 0 | 6 | "LFSCMX" |
| 6 | 2 | version of the game, can be ignored |
| 8 | 1 | version of the format, 0 |
| 9 | 1 | 0 for a track, 1 for a car |
| 10 | 6 | zero |
| 16 | 32 | name |
| 48 | 4 | colour of the ground: red, green, blue, 0 |
| 52 | 8 | zero |
| 60 | 8 | radius and height of the dome of the sky, floats |
| 68 | 4 | number of light schemes |
| 72 | 4 | number of configurations, 0 for a car |
| 76 | 4 | number of textures |
| 80 | 4 | number of objects |
| 84 | | light schemes, configurations, textures, objects, in this order |

| Block | Size | Contents |
|---|---|---|
| Light scheme | 72 | name, names of the textures for sky and surroundings (16 bytes each), colours of sky and sun, strengths, and direction of the sun |
| Configuration | 20 and more | name (16 bytes) and number of nodes, then the nodes of the track, 40 bytes each |
| Texture | 20 | name (16 bytes) and flags: 64 is shiny, 128 is a skin that the player can change |

An object is:

| Size | Contents |
|---|---|
| 16 | centre x, y, z, and radius |
| 2 | configurations in which it is shown, tracks only |
| 2 | flags, tracks only: 1 forwards, 2 backwards, 64 has a texture with alpha, 128 has one with an alpha test |
| 6 | number of textures, points and triangles, 16 bits each |
| 2 | zero |
| 8 each | textures: number of the texture, kind of surface, flags, zero, then number of its points and triangles, 16 bits each |
| 36 each | points: position, normal as 3 floats, place in the texture as 2 floats, colour as opacity, red, green, blue |
| 8 each | triangles: three 16-bit numbers of points in this object, and flags, where bit 0 is glass |

The kinds of surface are road, rumble strip, dirt, grass, sand, gravel, metal, concrete, tree, fence, wall and dirt wall, counted from 0. They are for tracks only.

## Open questions and notes

- In a texture of an object, the specification lists the two bytes at offsets 2 and 3 before those at 0 and 1. The order above goes by the offsets.
- The forum of the game can only be read after logging in, so it was not searched for converters or samples.

## Sources

- [CMX version 0](https://www.lfs.net/?page=CMX), specification by the makers, 12 April 2004
- [vasa-projekt: a reader in C#, from a study project](https://github.com/laadiim/vasa-projekt/blob/1e62bac5a685cf891f89f217fed750d2f3060475/SlimDXRenderer/ReaderCmx.cs)
