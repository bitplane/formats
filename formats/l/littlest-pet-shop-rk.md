---
id: littlest-pet-shop-rk
name: "Littlest Pet Shop model (RK)"
also_known_as: ["RKFORMAT"]
kinds: ["3D model or scene"]
extensions: ["rk"]
mime_types: []
platforms: ["Android"]
developers: []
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
needs: ["developer", "samples", "original software"]
---

# Littlest Pet Shop model (RK)

Models of a game about the toys Littlest Pet Shop for Android. The game for Windows uses another format, [Littlest Pet Shop model (FPM)](../l/littlest-pet-shop-fpm.md).

## How to recognise it

The file begins with `RKFORMAT`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Game Extractor | shows the mesh |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [Viewer_OBB_2_RK_RKFORMAT.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_OBB_2_RK_RKFORMAT.java)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `RKFORMAT` |
| 8 | 4 | 5 |
| 12 | 4 | 1 |
| 16 | 64 | name |
| 80 | 384 | table with 24 entries of 16 bytes |

An entry of the table has the kind of data, the position, the number of elements and the length in bytes (4 bytes each). Kind 3 are the corner points, kind 4 the indices. The others are not known.

A corner point takes 28 bytes: position and normal (3 floating-point numbers each) and the number −1. The indices have 2 bytes, three for a triangle.

## Open questions and notes

- The author of the reader did not find the texture coordinates.
- A search on GitHub found no other reader.

## Sources

- [Viewer_OBB_2_RK_RKFORMAT.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_OBB_2_RK_RKFORMAT.java)
