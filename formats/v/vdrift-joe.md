---
id: vdrift-joe
name: "VDrift car model (JOE)"
also_known_as: ["JOE", "JOE model"]
kinds: ["3D model or scene"]
extensions: ["joe"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["VDrift project"]
first_released: "<=2005"
date_basis: "sourced limit: the year of the first release"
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

# VDrift car model (JOE)

Models of cars and tracks for the free racing game VDrift. A file can hold several frames of the same model.

## How to recognise it

There is no known mark: the game reads the first four bytes but doesn't check them. The next number is the version, 3.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| VDrift | the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [VDrift: the reader and writer](https://github.com/vdrift/vdrift/blob/b4338c00ae8449385709e928deb873384cfef75f/src/graphics/model_joe03.cpp)

## Samples

None recorded yet.

## Original software

- [VDrift](https://vdrift.net/), free, with [source](https://github.com/VDrift/vdrift/tree/bc6d27931ec38acfc476c072802813b48c739d85). The last release is that of [20 October 2014](https://sourceforge.net/projects/vdrift/files/vdrift/vdrift-2014-10-20/), for Windows, macOS and as source

## Related formats

None known.

## Technical specification

Numbers are little-endian. The game turns the bytes round on big-endian machines.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | mark, not checked |
| 4 | 4 | version, 3 |
| 8 | 4 | number of triangles; the game accepts at most 32,000 |
| 12 | 4 | number of frames |

Each frame follows in full:

1. Triangles, 18 bytes each: three vertex numbers, three normal numbers and three texture coordinate numbers, 16 bits each. The three lists are counted apart.
2. The number of vertices, of texture coordinates and of normals, 32 bits each, in this order.
3. Vertices, three floats each.
4. Normals, three floats each.
5. Texture coordinates, two floats each.

The normals come before the texture coordinates, although their number stands after them.

## Open questions and notes

- Some files have the Y and Z values of the normals swapped. The game recognises and repairs this.
- Some files have no texture coordinates.
- The other programs found with a reader use a copy of the game's code, so there is no independent check.

## Sources

- Date: <https://en.wikipedia.org/wiki/VDrift>
- [VDrift: the reader and writer](https://github.com/vdrift/vdrift/blob/b4338c00ae8449385709e928deb873384cfef75f/src/graphics/model_joe03.cpp)
