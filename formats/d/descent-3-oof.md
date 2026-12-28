---
id: descent-3-oof
name: "Descent 3 polygon model (OOF)"
also_known_as: ["Outrage Object Format", "OOF", "Outrage Object File"]
kinds: ["3D model or scene", "animation"]
extensions: ["oof"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Outrage Entertainment"]
first_released: "<=1999"
date_basis: "sourced limit: the year of the game"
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

# Descent 3 polygon model (OOF)

OOF files hold the ships, robots, weapons and other objects of the game Descent 3. A model is a tree of sub-objects that can turn and move, with textures by name and marked places for guns and attachments. The format is a relative of the POF files of Descent and FreeSpace.

## How to recognise it

The file starts with the letters `PSPO` and a 32-bit version, for example 2300. The [models of FreeSpace](https://github.com/scp-fs2open/fs2open.github.com/blob/a1c15cc4dfa7a594298cfce05e01befbd89f8f9c/code/model/modelsinc.h) start with the same four letters.

## Versions and variants

| Version | Change |
|---|---|
| 1807 | oldest version the game reads |
| 1908 | gun points name the sub-object they belong to |
| 2100 | two extra numbers at each face for light maps |
| 2200 | animations have a time for each key |
| 2300 | an opacity for each vertex |

Versions below 18 are multiplied by 100 first. The game reads up to version 2300.

## What opens it

| Program | What it does |
|---|---|
| Descent 3 | the game; its source code is public |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The loader of the game: [polymodel.cpp](https://github.com/DescentDevelopers/Descent3/blob/f139fddff5cf50868c882b8e3c2f081419a5bfc7/model/polymodel.cpp), with [the versions](https://github.com/DescentDevelopers/Descent3/blob/f139fddff5cf50868c882b8e3c2f081419a5bfc7/model/polymodel.h) and [the structures and flags](https://github.com/DescentDevelopers/Descent3/blob/f139fddff5cf50868c882b8e3c2f081419a5bfc7/lib/polymodel_external.h).
- A description from the program OOF Editor, posted by its author SuperSheep in 2006: [forum thread at DescentBB](https://descentbb.net/viewtopic.php?p=160713).

## Samples

None recorded yet.

## Original software

- [Descent 3](https://archive.org/details/descent-3-disc-1), Interplay, June 1999, two discs, for Windows
- [Descent 3, demo](https://archive.org/details/D3DEMO_ISO), January 1999, for Windows
- [Descent 3: Sol Ascent](https://archive.org/details/descent-3-sol-ascent-oem-cd-rom), an edition for makers of hardware, March 1999, for Windows
- [Descent 3 at Steam](https://store.steampowered.com/app/273590/Descent_3/), for sale

## Related formats

[Descent 3 room](../d/descent-3-room.md) is another model format of the same game.

[Descent 3 texture (OGF)](../d/descent-3-ogf.md) holds its pictures.

## Technical specification

Numbers have 32 bits and are stored low byte first. A vector is three floats. A string is a 32-bit length and the text.

After the letters and the version come chunks until the end of the file. Each has four letters and a 32-bit length of its contents.

| Chunk | Contents |
|---|---|
| `OHDR` | the model as a whole |
| `SOBJ` | one sub-object |
| `TXTR` | names of the textures |
| `PINF` | text about the making of the file; not read by the game |
| `GRID` | grid; not read by the game |
| `GPNT` | gun points |
| `SPCL` | special points; not read by the game |
| `ATCH` | places for attachments |
| `NATH` | upward directions for the attachments |
| `GRND` | points on the ground |
| `WBAT` | weapon batteries |
| `RANI`, `ANIM` | turning of the sub-objects |
| `PANI` | movement of the sub-objects |

### OHDR

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of sub-objects |
| 4 | 4 | radius of the model (float) |
| 8 | 12 | lowest corner of its box (vector) |
| 20 | 12 | highest corner of its box (vector) |
| 32 | 4 | number of detail levels, followed by a number for each |

### SOBJ

| Size | Meaning |
|---|---|
| 4 | number of the sub-object, from 0 |
| 4 | number of the parent, -1 for none |
| 12, 4, 12 | normal, distance and point of a dividing plane; left over |
| 12 | position relative to the parent (vector) |
| 4 | radius (float) |
| 4, 4 | offsets of a tree and of data; not used |
| 12 | centre (vector), only after version 1805 |
| string | name |
| string | properties, as text |
| 4, 4 | kind and axis of the movement |
| 4 | number of old data values, followed by them |
| 4 | number of vertices |
| 12 each | position of the vertices |
| 12 each | normals of the vertices |
| 4 each | opacity of the vertices, only since version 2300 |
| 4 | number of faces |
| ... | faces |

One face:

| Size | Meaning |
|---|---|
| 12 | normal |
| 4 | number of corners |
| 4 | 0 for a plain colour, anything else for a texture |
| 4 or 3 | number of the texture, or three bytes red, green and blue |
| 12 for each corner | number of the vertex, and two floats with the texture coordinates |
| 8 | two floats for light maps, only since version 2100 |

### Points and textures

`GPNT`, `ATCH`, `GRND` and `NATH` hold a number of points, and for each the number of the sub-object, a position and a direction. `TXTR` holds a number of names; the game looks for a texture of that name with the ending `.OGF`. `WBAT` holds a number of batteries, each with a list of gun points and a list of sub-objects that are turrets; the game uses at most eight of each.

### Animation

Since version 2200 there is a record for every sub-object: number of keys, first and last time, then the keys. A key in `RANI` has a time, a vector for the axis and an angle. The angle is a whole number; the game multiplies a part of a full turn by 65535, so a full turn is about that. A key in `PANI` has a time and a vector. In older files the chunk starts with one number of keys for all sub-objects, and the keys have no times. The keys of `RANI` follow on from each other: the game applies each turn to the result of those before it.

## Open questions and notes

- The forum's description says that each detail level in `OHDR` has a number and a float with the depth. The game reads one 32-bit value for each.
- The game accepts the chunk names in the program as numbers, so that they appear turned round in its source (`RDHO` for `OHDR`).
- The description in the forum adds the chunk `SPCL`, which the game skips.

## Sources

- Date: <https://en.wikipedia.org/wiki/Descent_3>
- [polymodel.cpp](https://github.com/DescentDevelopers/Descent3/blob/f139fddff5cf50868c882b8e3c2f081419a5bfc7/model/polymodel.cpp)
- [the versions](https://github.com/DescentDevelopers/Descent3/blob/f139fddff5cf50868c882b8e3c2f081419a5bfc7/model/polymodel.h)
- [the structures and flags](https://github.com/DescentDevelopers/Descent3/blob/f139fddff5cf50868c882b8e3c2f081419a5bfc7/lib/polymodel_external.h)
- [forum thread at DescentBB](https://descentbb.net/viewtopic.php?p=160713)
