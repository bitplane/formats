---
id: drome-racers-md2
name: "Drome Racers model (MD2)"
also_known_as: ["MDL3", "GEO2"]
kinds: ["3D model or scene"]
extensions: ["md2"]
mime_types: []
platforms: ["Windows"]
developers: ["Attention to Detail"]
first_released: "<=2002"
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

# Drome Racers model (MD2)

Model file of the racing game Drome Racers. It has nothing in common with the MD2 files of Quake II ([MD2 model (Quake II)](../q/quake-2-md2.md)). LEGO Racers 2 has files with the same ending and a related engine, but according to a discussion among fans the two layouts differ.

## How to recognise it

The file begins with `MDL3`. A later block begins with `GEO2`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Game Extractor | shows the mesh |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [Viewer_GTC_MD2_MDL3.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_GTC_MD2_MDL3.java)
- Discussion about the files, 2016: [Rock Raiders United](https://rockraidersunited.com/topic/7060-drome-racers-model-format)

## Samples

None recorded yet.

## Original software

- [Drome Racers](https://archive.org/details/Igotitfromadiscnos), 2002, the disc, for Windows
- [Drome Racers, Dutch edition](https://archive.org/details/drome-racers_202107), for Windows
- [Drome Racers and LEGO Creator](https://archive.org/details/lego-creator-kk_202601), a double pack of 2005, for Windows

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The file is a list of blocks: name (4 letters), length (4 bytes), data.

**`MDL3`**

1. Five floating-point numbers: three for the inertia, a radius, and the distance at which the model fades.
2. A number that says whether a box follows. The box has 10 floating-point numbers: lowest corner, highest corner, centre and an angle.
3. Flags, 16 bytes, and 48 unknown bytes.
4. Number of textures. Each has a file name of 256 bytes, its use, and an index.
5. Number of materials. Each has four colours of 4 floating-point numbers (ambient, diffuse, specular, emissive), shininess, transparency, type, flags and a name of 12 bytes for an animation.

**`GEO2`**

1. Number of levels of detail.
2. For each level: its type, the longest edge, the number of groups, and two pointers. If the first pointer is not zero, there is a position of 12 bytes for each group.
3. For each group: a header with the index of the material, up to four textures, the offsets of position, normal, colour and texture coordinates within a corner point, and the bytes per corner point; then the corner points; then lists of indices of 2 bytes, each with the kind of primitive and the count.

A pointer is an address in the memory of the original program; it only matters whether it is zero.

## Open questions and notes

- In the discussion a fan wrote in 2017 that he could read all models and was working on a tool. The tool was not found. A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Drome_Racers>
- [Viewer_GTC_MD2_MDL3.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_GTC_MD2_MDL3.java)
- [Rock Raiders United](https://rockraidersunited.com/topic/7060-drome-racers-model-format)
