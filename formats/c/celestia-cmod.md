---
id: celestia-cmod
name: "Celestia model (CMOD)"
also_known_as: ["CMOD", "Celestia 3D model"]
kinds: ["3D model or scene"]
extensions: ["cmod"]
mime_types: []
platforms: ["Windows", "Linux", "Macintosh"]
developers: ["Chris Laurel", "Celestia Development Team"]
first_released: "<=2001"
date_basis: "sourced limit: the first release of Celestia; the format may be younger"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Celestia model (CMOD)

Celestia is a free program that shows the universe in 3D. CMOD is its own format for models of spacecraft, asteroids and other bodies. A model has a list of materials and one or more meshes. There is a text form and a binary form.

## How to recognise it

The first 16 characters are:

- `#celmodel__ascii` for text
- `#celmodel_binary` for binary

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Celestia | reads both forms; its source code also writes both |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Celestia's reader and writer, with a description in the comments](https://github.com/CelestiaProject/Celestia/blob/5d3e21543f7bfaa587c628e2eaeb39745d8baf5a/src/celmodel/modelfile.cpp)
- [Numbers of the vertex values and of the groups](https://github.com/CelestiaProject/Celestia/blob/5d3e21543f7bfaa587c628e2eaeb39745d8baf5a/src/celmodel/mesh.h)
- [Numbers for blending and textures](https://github.com/CelestiaProject/Celestia/blob/5d3e21543f7bfaa587c628e2eaeb39745d8baf5a/src/celmodel/material.h)

## Samples

None recorded yet.

## Original software

The source code of Celestia is on [GitHub](https://github.com/CelestiaProject/Celestia).

## Related formats

None known.

## Technical specification

All materials come first, then the meshes.

**Text form:**

| Part | How it is written |
|---|---|
| Material | `material … end_material` with any of: `diffuse`, `specular`, `emissive` (three floats), `specpower`, `opacity` (one float), `blend` (`normal`, `add` or `premultiplied`), `texture0`, `normalmap`, `specularmap`, `emissivemap` (a file name in quotes) |
| Mesh | `mesh … end_mesh` |
| In it: layout | `vertexdesc … end_vertexdesc`, each line with a meaning and a type, for example `position f3` |
| Then: points | `vertices`, their number, then the values |
| Then: groups | kind of group, number of the material, number of indices, the indices |

Materials and points are counted from 0. Material −1 means none. Values that a material leaves out are black, highlight power 1 and opacity 1.

**Binary form.** After the header comes a row of 16-bit codes. All numbers are little-endian.

| Code | Meaning | What follows |
|---|---|---|
| 1001 | material begins | |
| 1002 | material ends | |
| 1003, 1004, 1014 | diffuse, specular, emissive colour | value |
| 1005, 1006 | highlight power, opacity | value |
| 1007 | texture | 16-bit kind: 0 colour, 1 normals, 2 highlights, 3 emission; then a value with the file name |
| 1015 | blending | 16-bit number: 0 normal, 1 add, 2 premultiplied |
| 1009, 1010 | mesh begins, ends | |
| 1011, 1012 | layout begins, ends | pairs of 16-bit numbers: meaning, type |
| 1013 | points | 32-bit number of points, then their values |

A "value" starts with a 16-bit type: 1 to 4 for that many floats, 5 for text (16-bit length and characters), 6 for a 32-bit integer, 7 for a colour of three floats.

| Meaning of a point's value | Number |
|---|---|
| `position` | 0 |
| `color0`, `color1` | 1, 2 |
| `normal` | 3 |
| `tangent` | 4 |
| `texcoord0` to `texcoord3` | 5 to 8 |
| `pointsize` | 9 |

The types are 0 to 3 for `f1` to `f4` (one to four floats), and 4 for `ub4` (four bytes).

After the points come the groups. Each has a 16-bit kind, a 32-bit material number, a 32-bit number of indices and the indices with 32 bits each. The kinds are 0 `trilist`, 1 `tristrip`, 2 `trifan`, 3 `linelist`, 4 `linestrip`, 5 `points`, 6 `sprites`.

## Open questions and notes

- We read the present reader of Celestia. No second reader has been checked yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Celestia>
- [Celestia's reader and writer, with a description in the comments](https://github.com/CelestiaProject/Celestia/blob/5d3e21543f7bfaa587c628e2eaeb39745d8baf5a/src/celmodel/modelfile.cpp)
- [Numbers of the vertex values and of the groups](https://github.com/CelestiaProject/Celestia/blob/5d3e21543f7bfaa587c628e2eaeb39745d8baf5a/src/celmodel/mesh.h)
- [Numbers for blending and textures](https://github.com/CelestiaProject/Celestia/blob/5d3e21543f7bfaa587c628e2eaeb39745d8baf5a/src/celmodel/material.h)
