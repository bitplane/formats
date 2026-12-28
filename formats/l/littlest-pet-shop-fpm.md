---
id: littlest-pet-shop-fpm
name: "Littlest Pet Shop model (FPM)"
also_known_as: ["FPM7"]
kinds: ["3D model or scene"]
extensions: ["fpm"]
mime_types: []
platforms: ["Windows"]
developers: ["EA Salt Lake"]
first_released: "<=2008"
date_basis: "sourced limit: the year of the game for Windows"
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

# Littlest Pet Shop model (FPM)

Models of the game Littlest Pet Shop for Windows. A file holds groups, a group holds parts, and each part has its own corner points and a triangle strip. The game of the same name for Android has the format [Gameloft model (RK)](../l/littlest-pet-shop-rk.md).

## How to recognise it

The file begins with `FPM7`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Game Extractor | shows the mesh |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [Viewer_SHD_MRTS_FPM_FPM7.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_SHD_MRTS_FPM_FPM7.java)

## Samples

None recorded yet.

## Original software

Perhaps a changed copy: the game as it was installed, not the disc. What may have been changed is not known, and no unchanged copy was found.

- [Littlest Pet Shop](https://archive.org/details/littlest-pet-shop-windows), Windows, October 2008, with the archives `data.big` and `data2.big` (512,712,720 bytes)

It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. Positions count from the start of the file unless stated otherwise.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `FPM7` |
| 4 | 4 | length of the file |
| 8 | 4 | position of the description, 32 |
| 12 | 4 | position of the mesh data |
| 16 | 16 | 0 |

**Description:** 24 floating-point numbers, the number of groups, the position of the groups.

**Group:** 8 floating-point numbers, the number 1, the position of further data, 8 zero bytes. At that position stand 8 floating-point numbers, the number of parts, a 0, the position of the parts, 20 zero bytes.

**Part:** 8 floating-point numbers, the position of its mesh data, a 0, the position of a closing block, 4 unknown bytes.

**Mesh data**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | not known |
| 12 | 4 | length |
| 16 | 4 | position of the corner points, counted from the start of the mesh data in the file; 16 bytes stand there before the first point |
| 20 | 4 | position of the indices, counted in the same way |

After some fields of 2 bytes come the number of indices, the bytes per corner point (32 or 36, 1 byte) and the number of corner points (2 bytes). The indices have 2 bytes and form a triangle strip. A corner point begins with position, normal (3 floating-point numbers each) and texture coordinates (2 floating-point numbers).

## Open questions and notes

- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.

## Sources

- Maker: [Wikipedia: Littlest Pet Shop](https://en.wikipedia.org/wiki/Littlest_Pet_Shop_%28video_game%29)
- Date: <https://en.wikipedia.org/wiki/Littlest_Pet_Shop_%28video_game%29>
- [Viewer_SHD_MRTS_FPM_FPM7.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_SHD_MRTS_FPM_FPM7.java)
