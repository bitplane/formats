---
id: roblox-mesh
name: "Roblox mesh"
also_known_as: ["FileMesh"]
kinds: ["3D model or scene"]
extensions: ["mesh"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Roblox Corporation"]
first_released: "<=2006"
date_basis: "sourced limit: the year the service opened to the public"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "an official description"]
---

# Roblox mesh

A model as Roblox stores it for its games: a part of a figure, a hat or any other object. The first versions were text. Later ones are binary and can hold several levels of detail, a skeleton and a talking face.

## How to recognise it

The file begins with a line of text, `version ` and a number such as `1.00` or `4.01`, followed by a line feed. That is 13 bytes with the line feed.

## Versions and variants

| Version | What changed |
|---|---|
| 1.00, 1.01 | text. In 1.00 the positions are twice as big as they should be and have to be halved. |
| 2.00 | binary |
| 3.00, 3.01 | several levels of detail |
| 4.00, 4.01 | bones and weights |
| 5.00 | poses of the face |
| 6.00, 7.00 | later versions; not described here |

## What opens it

| Program | What it does |
|---|---|
| Roblox | the game service itself |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Roblox Mesh Format, an unofficial description by MaximumADHD, revised in 2025](https://devforum.roblox.com/t/326114)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers in the binary versions are little-endian.

### Version 1

Three lines of text: the version, the number of triangles, and the corners. Each corner has three groups of the form `[x,y,z]`: position, normal and texture coordinate. So there are nine groups to a triangle. The third number of the texture coordinate isn't used, and the second one runs the other way up: use 1 minus the value.

### Version 2

A header follows the first line.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | size of this header, 12 |
| 2 | 1 | size of a vertex, 36 or 40 |
| 3 | 1 | size of a triangle, 12 |
| 4 | 4 | number of vertices |
| 8 | 4 | number of triangles |

Then come the vertices and the triangles. A triangle is three 32-bit vertex numbers. A vertex:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | position, three floats |
| 12 | 12 | normal, three floats |
| 24 | 8 | texture coordinate, two floats |
| 32 | 4 | tangent and its sign, four signed bytes; divide by 127 |
| 36 | 4 | colour: red, green, blue, opacity. Left out when a vertex has 36 bytes. |

### Version 3

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | size of this header, 16 |
| 2 | 1 | size of a vertex |
| 3 | 1 | size of a triangle |
| 4 | 2 | size of an entry of the list of detail levels, 4 |
| 6 | 2 | number of entries in that list |
| 8 | 4 | number of vertices |
| 12 | 4 | number of triangles |

After the triangles comes the list of 32-bit numbers. Each pair of neighbours gives the first triangle of a level of detail and the first triangle after it. The list `0, 1820, 2672` means that triangles 0 to 1819 are the finest level.

### Version 4 and 5

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | size of this header, 24 |
| 2 | 2 | kind of level of detail |
| 4 | 4 | number of vertices |
| 8 | 4 | number of triangles |
| 12 | 2 | number of entries in the list of detail levels |
| 14 | 2 | number of bones |
| 16 | 4 | size of the bone names in bytes |
| 20 | 2 | number of subsets |
| 22 | 1 | number of high-quality levels |
| 23 | 1 | not used |

Version 5 adds two 32-bit numbers: the format of the face data (1) and its size.

The parts follow in this order: vertices; if there are bones, four bone numbers and four weights for each vertex, one byte each; triangles; detail levels; bones; bone names, each ended by a zero byte; subsets; and in version 5 the face data.

A bone number in a vertex counts within the subset that the vertex belongs to. The subset has a table that gives the real number of the bone.

A bone:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | where its name begins within the names |
| 4 | 2 | number of the parent bone, 65535 for none |
| 6 | 2 | number of the parent for levels of detail, 65535 for none |
| 8 | 4 | distance from the bone to the farthest vertex that it can move, a float |
| 12 | 36 | rotation, 3 × 3 floats |
| 48 | 12 | position, three floats |

The rotation and position of a bone hold for the whole model, not in relation to the parent.

A subset:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | first triangle |
| 4 | 4 | number of triangles |
| 8 | 4 | first vertex |
| 12 | 4 | number of vertices |
| 16 | 4 | number of bones used |
| 20 | 52 | the numbers of up to 26 bones, 16 bits each |

## Open questions and notes

- The description comes from a user of Roblox, not from the company. No second reader was looked for.

## Sources

- Date: <https://en.wikipedia.org/wiki/Roblox>
- [Roblox Mesh Format, an unofficial description by MaximumADHD, revised in 2025](https://devforum.roblox.com/t/326114)
