---
id: descent-3-room
name: "Descent 3 room"
also_known_as: ["ORF", "Outrage Room Format"]
kinds: ["3D model or scene"]
extensions: ["orf"]
mime_types: []
platforms: ["Windows"]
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

# Descent 3 room

One room of a level for the game Descent 3, saved by the level editor of its maker Outrage. The rooms are building blocks that are joined to make a level.

## How to recognise it

There is no real mark. In files that the editor writes now the first 32-bit number is 5, and the third is the version, 4.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| D3Edit | the level editor of the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Descent 3: the editor's code that reads and writes rooms](https://github.com/DescentDevelopers/Descent3/blob/f139fddff5cf50868c882b8e3c2f081419a5bfc7/editor/Erooms.cpp)

## Samples

None recorded yet.

## Original software

- [Descent 3 level editor](https://archive.org/details/d3edit_v11), for Windows: `d3edit11.exe` of 30 July 2000, with source
- [Descent 3](https://archive.org/details/descent-3-disc-1), Interplay, June 1999, two discs, for Windows
- [Descent 3 at Steam](https://store.steampowered.com/app/273590/Descent_3/), for sale

## Related formats

- [Descent 3 texture (OGF)](../d/descent-3-ogf.md): pictures of the same game

## Technical specification

Numbers are little-endian. The file is a list of blocks. Each has a 32-bit number for its kind, a 32-bit length without these eight bytes, and its data. A reader skips kinds that it doesn't know.

| Kind | Contents |
|---|---|
| 0 | old head: number of points, number of faces |
| 5 | new head: version, number of points, number of faces |
| 1 | the points: x, y and z as floats |
| 4 | the textures: how many, then their names, each closed by a zero byte. Unused places have an empty name. |
| 2 | the faces |
| 3 | end of the file, with length 4 |

A **face** has:

1. in version 4, a byte with a factor for the light; older files count as 4
2. the number of its corners, 32 bits
3. its normal, 3 floats
4. the number of its texture in the list, counted from 0, 16 bits
5. for each corner: number of the point (16 bits, counted from 0), u and v as floats, four floats that the editor writes as 0, and since version 1 the opacity as a float from 0 to 1

## Open questions and notes

In version 1 the opacity is read, but then replaced by full opacity.

Another description, by the site descent3.com, couldn't be opened because of a faulty certificate.

## Sources

- Date: <https://en.wikipedia.org/wiki/Descent_3>
- [Descent 3: the editor's code that reads and writes rooms](https://github.com/DescentDevelopers/Descent3/blob/f139fddff5cf50868c882b8e3c2f081419a5bfc7/editor/Erooms.cpp)
