---
id: evil-dead-pc-mesh
name: "Evil Dead mesh (PC_MESH)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["pc_mesh"]
mime_types: []
platforms: ["Windows"]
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

# Evil Dead mesh (PC_MESH)

Mesh file of one of the Evil Dead games for the PC. The reader doesn't say which one.

## How to recognise it

There is no mark. The file begins with the numbers 1, 8 and 0, 4 bytes each, low byte first.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Game Extractor | shows the mesh |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [Viewer_PC_PCMESH.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PC_PCMESH.java)

## Samples

None recorded yet.

## Original software

It is not known which game is meant. The Internet Archive was searched for the games of the series, and no file list shows such a file.

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 1 |
| 4 | 4 | 8 |
| 8 | 4 | 0 |
| 12 | 4 | number of corner points |
| 16 | 4 | number of unknown entries |
| 20 | 4 | number of triangles |

Three lists follow:

1. corner points, 36 bytes each: position (3 floating-point numbers), 4 unknown floating-point numbers, texture coordinates (2 floating-point numbers);
2. the unknown entries, 2 bytes each;
3. triangles, three indices of 2 bytes each, starting at 0.

## Open questions and notes

- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.
- By [a discussion of 2019](https://www.zenhax.com/viewtopic.php@t=12869.html) the archives of Evil Dead: Regeneration for the PC hold files of the library RenderWare. That makes this game an unlikely source of the format.

## Sources

- [Viewer_PC_PCMESH.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PC_PCMESH.java)
