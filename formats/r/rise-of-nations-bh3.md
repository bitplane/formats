---
id: rise-of-nations-bh3
name: "Rise of Nations model and animation (BH3, BHA)"
also_known_as: ["BH3", "BHA"]
kinds: ["3D model or scene", "animation"]
extensions: ["bh3", "bha"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "samples"]
---

# Rise of Nations model and animation (BH3, BHA)

The models of the game Rise of Nations. A `.bh3` file has a model with its bones. A `.bha` file has an animation for a model with the same skeleton.

## How to recognise it

No mark at the start. The file begins with the length of its first chunk.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Rise of Nations File Converter](https://petar.page/l/ron-rfc-home) (Petar Tasev, .NET, source on GitHub) | turns `.bh3` into glTF, and glTF into `.bh3` and `.bha` |
| [Blender add-on](https://github.com/ptasev/Rise-of-Nations/tree/a3b6b89ee6ea4dfc3f1d0d019882be2b62e4170e/src/python/riseofnations/blender) (by the same author) | reads and writes `.bh3` and `.bha` in Blender; no longer supported |

## Documentation

- [`BH3.bt`](https://github.com/ptasev/Rise-of-Nations/blob/a3b6b89ee6ea4dfc3f1d0d019882be2b62e4170e/src/010templates/BH3.bt) and [`BHa.bt`](https://github.com/ptasev/Rise-of-Nations/blob/a3b6b89ee6ea4dfc3f1d0d019882be2b62e4170e/src/010templates/BHa.bt): templates for the 010 Editor that describe both files
- [Rise of Nations tools, README](https://github.com/ptasev/Rise-of-Nations/blob/a3b6b89ee6ea4dfc3f1d0d019882be2b62e4170e/README.md)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From the templates for the 010 Editor. Numbers are little-endian. The file is a tree of chunks. Each chunk begins with 8 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | length |
| 4 | 2 | number of the chunk type |
| 6 | 2 | number of chunks inside it |

Chunks of a `.bh3` file:

| Type | Contents |
|---|---|
| 2 | places of the points |
| 3 | normals |
| 4 | texture coordinates |
| 5 | triangles |
| 7 | a bone: name, rotation and place |

In a `.bha` file, chunk 7 has the keys of the animation: time, rotation and place.

## Open questions and notes

- The converter allows one bone for each point and one texture.

## Sources

- Date: no source
- [`BH3.bt`](https://github.com/ptasev/Rise-of-Nations/blob/a3b6b89ee6ea4dfc3f1d0d019882be2b62e4170e/src/010templates/BH3.bt)
- [`BHa.bt`](https://github.com/ptasev/Rise-of-Nations/blob/a3b6b89ee6ea4dfc3f1d0d019882be2b62e4170e/src/010templates/BHa.bt)
- [Rise of Nations tools, README](https://github.com/ptasev/Rise-of-Nations/blob/a3b6b89ee6ea4dfc3f1d0d019882be2b62e4170e/README.md)
