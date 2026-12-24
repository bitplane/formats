---
id: two-worlds-2-vdf
name: "Two Worlds II model (VDF)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["vdf"]
mime_types: []
platforms: ["Windows"]
developers: ["Reality Pump"]
first_released: "<=2010"
date_basis: "sourced limit: the year of the game"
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

# Two Worlds II model (VDF)

Models of the role-playing game Two Worlds II. A file is a tree of groups with named fields; a mesh is a group with the fields `Vertexes` and `Faces`.

## How to recognise it

The file begins with the bytes 159, 153, 102, 246, 2 (hexadecimal `9F 99 66 F6 02`).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Game Extractor | shows the meshes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [Viewer_WD_WD_VDF.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_WD_WD_VDF.java); the archive reader [Plugin_WD_WD.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_WD_WD.java) names the game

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
| 0 | 5 | mark |
| 5 | 4 | length of the rest of the file |
| 9 | 4 | −1 |

Then a list of entries. Each begins with one byte: 1 for a field, 2 for a group.

- **Field:** its length including the length itself (4 bytes), an unknown byte, the length of the name (4 bytes), the name, the data.
- **Group:** its length counted in the same way (4 bytes), a number that says what it holds (0 fields, 1 meshes), then more entries.

| Field of a mesh | Contents |
|---|---|
| `NumVertexes` | number of corner points |
| `NumFaces` | number of indices, thus three times the number of triangles |
| `Type` | a number, not known |
| `Vertexes` | corner points, 36 bytes each |
| `Faces` | three indices of 2 bytes for each triangle |

A corner point has the position (3 floating-point numbers), 8 unknown bytes, the texture coordinates (2 floating-point numbers) and 8 more unknown bytes.

## Open questions and notes

- No second reader was looked for.

## Sources

- Date: <https://en.wikipedia.org/wiki/Two_Worlds_II>
- [Viewer_WD_WD_VDF.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_WD_WD_VDF.java)
- [Plugin_WD_WD.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_WD_WD.java)
