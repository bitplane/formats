---
id: three-js-json-model
name: "three.js JSON model"
also_known_as: ["three.js JSON Model format 3", "three.js geometry"]
kinds: ["3D model or scene", "animation"]
extensions: ["json", "js"]
mime_types: []
platforms: ["Web"]
developers: ["three.js project"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# three.js JSON model

The older model format of three.js, a library for 3D graphics in web pages. The file is JSON. Exporters for Blender, Maya and other programs used to write it.

## How to recognise it

The file is a JSON object with `metadata`. In it stands `formatVersion` with the value 3 or 3.1. The names `vertices` and `faces` follow.

## Versions and variants

| Version | Difference |
|---|---|
| 3 | the second texture coordinate runs from the top |
| 3.1 | it is no longer turned over |

three.js has other JSON formats with the number 4: geometry, material, texture and scene. They are built differently and aren't covered here.

## What opens it

| Program | What it does |
|---|---|
| three.js | versions of that time have `JSONLoader`; the version opened here is r84 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [three.js wiki: JSON Model format 3, saved in 2015](https://web.archive.org/web/2015/https://github.com/mrdoob/three.js/wiki/JSON-Model-format-3)
- [three.js r84: the loader](https://github.com/mrdoob/three.js/blob/3d8e0d43c6b79468a585cb37c63c3692a58125dc/src/loaders/JSONLoader.js)

## Samples

- Models in the source of three.js r84: [`flamingo.js`](https://github.com/mrdoob/three.js/blob/3d8e0d43c6b79468a585cb37c63c3692a58125dc/examples/models/animated/flamingo.js) (79,998 bytes) and [`horse.js`](https://github.com/mrdoob/three.js/blob/3d8e0d43c6b79468a585cb37c63c3692a58125dc/examples/models/animated/horse.js) (162,420), which move, and [`simple.js`](https://github.com/mrdoob/three.js/blob/3d8e0d43c6b79468a585cb37c63c3692a58125dc/examples/models/skinned/simple/simple.js) (5,714), which has bones

## Original software

- [three.js r84](https://github.com/mrdoob/three.js/tree/3d8e0d43c6b79468a585cb37c63c3692a58125dc), free, open source, with the exporters for [Blender, Maya and 3ds Max](https://github.com/mrdoob/three.js/tree/3d8e0d43c6b79468a585cb37c63c3692a58125dc/utils/exporters)

## Related formats

None known.

## Technical specification

| Name | Contents |
|---|---|
| `materials` | list of materials |
| `vertices` | x, y, z of all points in one row |
| `normals` | x, y, z of all normals |
| `colors` | the colours |
| `uvs` | one or more lists of texture coordinates, u and v in turn |
| `faces` | the faces, see below |
| `scale` | the positions are divided by this number |
| `skinIndices`, `skinWeights`, `influencesPerVertex` | bones and weights of the points; two of each per point unless stated otherwise |
| `bones` | the skeleton |
| `morphTargets` | further shapes, each with a name and `vertices` |
| `animation`, `animations` | movements |

`faces` is one long row of numbers. Each face begins with a number whose bits say what follows. All following numbers count from 0 in their lists.

| Bit | If set | Numbers that follow |
|---|---|---|
| 0 | four corners instead of three | 3 or 4 points; always there |
| 1 | material | 1 |
| 2 | one texture coordinate for the face | 1 for each list in `uvs` |
| 3 | texture coordinate for each corner | 3 or 4 for each list in `uvs` |
| 4 | one normal | 1 |
| 5 | normal for each corner | 3 or 4 |
| 6 | one colour | 1 |
| 7 | colour for each corner | 3 or 4 |

For example, `0, 0,1,2` is a plain triangle, and `2, 0,1,2, 0` is a triangle with material 0.

## Open questions and notes

- The two sources disagree on `colors`. The example in the wiki has three fractions for each colour. The loader of r84 takes one whole number, as in `0xff0000`.
- The loader of r84 doesn't read bit 2.

## Sources

- [three.js wiki: JSON Model format 3, saved in 2015](https://web.archive.org/web/2015/https://github.com/mrdoob/three.js/wiki/JSON-Model-format-3)
- [three.js r84: the loader](https://github.com/mrdoob/three.js/blob/3d8e0d43c6b79468a585cb37c63c3692a58125dc/src/loaders/JSONLoader.js)
