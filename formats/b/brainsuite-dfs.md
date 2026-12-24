---
id: brainsuite-dfs
name: "BrainSuite surface (DFS)"
also_known_as: ["DFS", "BrainSuite Surface File"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["dfs"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["David Shattuck"]
first_released: "<=2010"
date_basis: "sourced limit: the published source code is dated 24 August 2010"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# BrainSuite surface (DFS)

Surfaces of the brain from the program BrainSuite, which finds them in MRI scans.

## How to recognise it

`DFS_LE v2.0` for little-endian or `DFS_BE v2.0` for big-endian numbers, followed by a zero byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| BrainSuite | reads and writes it |
| NiiVue | a viewer for web pages; little-endian files only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [BrainSuite: DFS](https://brainsuite.org/formats/dfs/)
- [BrainSuite: source code of a reader and writer](https://brainsuite.org/examples/dfsurface.h)
- [NiiVue: another reader](https://github.com/niivue/niivue/blob/63f1dbc2a89922ee51ee2964bbb94bb831f8a187/packages/niivue/src/nvmesh-loaders.ts)

## Samples

None recorded yet.

## Original software

- [BrainSuite](https://brainsuite.org/)

## Related formats

- [Surf Ice mesh (MZ3)](../s/surf-ice-mz3.md): another format for brain surfaces

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | mark with the byte order, ended by a zero byte |
| 12 | 4 | size of the header, which is the position of the first data |
| 16 | 4 | position of metadata, not used |
| 20 | 4 | position of data about the patient, not used |
| 24 | 4 | number of triangles |
| 28 | 4 | number of points |
| 32 | 4 | number of triangle strips, not used |
| 36 | 4 | size of the strips, not used |
| 40 | 4 | position of the normals |
| 44 | 4 | position of the texture positions |
| 48 | 4 | position of the colours |
| 52 | 4 | position of the labels |
| 56 | 4 | position of the values |
| 60 | 124 | not used |

A position of 0 means that the file doesn't have this part.

| Part | Size for one triangle or point |
|---|---|
| triangles | three 32-bit numbers of points, counted from 0 |
| points | x, y and z as floats |
| normals | 3 floats |
| texture positions | 2 floats |
| colours | red, green and blue as floats from 0 to 1 |
| labels | a 16-bit whole number |
| values | a float |

The triangles start at the end of the header and the points follow them directly.

## Open questions and notes

NiiVue takes the number at byte 52 for a "precision" and the bytes after it for a matrix. In the code from BrainSuite, byte 52 is the position of the labels. BrainSuite's code also says that some space at the end of the header once held something else, so NiiVue may follow an older version.

NiiVue notes that the corners of the triangles run the other way round than in most formats.

## Sources

- [BrainSuite: DFS](https://brainsuite.org/formats/dfs/)
- [BrainSuite: source code of a reader and writer](https://brainsuite.org/examples/dfsurface.h)
- [NiiVue: another reader](https://github.com/niivue/niivue/blob/63f1dbc2a89922ee51ee2964bbb94bb831f8a187/packages/niivue/src/nvmesh-loaders.ts)
