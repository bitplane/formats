---
id: titan-quest-msh
name: "Titan Quest model (MSH, ANM)"
also_known_as: ["Titan Quest mesh", "Titan Quest animation"]
kinds: ["3D model or scene", "animation"]
extensions: ["msh", "anm"]
mime_types: []
platforms: ["Windows"]
developers: ["Iron Lore Entertainment"]
first_released: "<=2006"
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

# Titan Quest model (MSH, ANM)

Models and movements of the role-playing game Titan Quest. Its textures are described at [Titan Quest TEX texture](../t/titan-quest-tex.md).

## How to recognise it

The file begins with `MSH` and a version byte, 10 or 11 as a number (not as a digit).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows and converts models with movements, with a plug-in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_TQ_msh.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/demonsangel/import/fmt_TQ_msh.py)

## Samples

None recorded yet.

## Original software

- [Titan Quest, demo](https://archive.org/details/TitanQuest_201404), 2006, Windows
- [Titan Quest](https://archive.org/details/TitanQuestUSA), Iron Lore Entertainment, 26 June 2006, Windows, version for the USA, disc image

## Related formats

None known.

## Technical specification

Low byte first; numbers have 4 bytes unless noted. After the four bytes of the head come blocks: number, size, data.

| Block | Holds |
|---|---|
| 0 | information, not described |
| 4 | corners |
| 5 | triangles |
| 6 | bones |
| 7 | materials |
| 10 | box or extents, 28 bytes |

**Corners:** number of parts of a corner, size of a corner in bytes, number of corners, then a number for each part, then the corners. The parts:

| Number | Part | Size |
|---|---|---|
| 0 | position, 3 floats | 12 |
| 1 | normal, 3 floats | 12 |
| 2, 3 | not used by the plug-in | 12 each |
| 4 | texture coordinates, 2 floats | 8 |
| 5 | weights, 4 floats | 16 |
| 6 | bones, 4 bytes | 4 |
| 14 | not used by the plug-in | 4 |

**Triangles:** number of triangles, number of groups, then three numbers of 2 bytes for each triangle. Each group has the number of its material, its first triangle, its number of triangles, (in version 11 a further number and a box of 6 floats), the number of its bones and their numbers. The bone numbers in the corners count within this list.

**Bones:** the number of bones; for each its name, the number of its first child, the number of children, and a matrix of 4 rows with 3 floats.

**Materials:** settings with a name and a kind: 7 is the name of a texture, 8 two floats, 9 a colour of three floats, 10 a float.

**`.anm`:** at byte 4 the number of bones, the number of frames and the frames per second. Then for each bone and frame 56 bytes: position (3 floats), rotation (4 floats, a quaternion), scale (3 floats) and a second quaternion.

## Open questions and notes

- This rests on the plug-in alone. A web search and a search of the repositories on GitHub in December 2026 found no other description; one exporter exists there without its source. A member of the forum of Crate Entertainment names a converter to Collada, which was not found.
- A second reader in a set of tools for a modification of the game was written with the help of an AI and was not used.

## Sources

- Date: <https://en.wikipedia.org/wiki/Titan_Quest>
- [`fmt_TQ_msh.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/demonsangel/import/fmt_TQ_msh.py)
