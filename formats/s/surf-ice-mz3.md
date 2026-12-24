---
id: surf-ice-mz3
name: "Surf Ice mesh (MZ3)"
also_known_as: ["MZ3"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["mz3"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["Chris Rorden"]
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
needs: ["samples", "original software"]
---

# Surf Ice mesh (MZ3)

A small binary format for surfaces of the brain, made for the viewer Surf Ice. A file can hold a mesh, colours or measured values for the points of another mesh.

## How to recognise it

The file is often packed with gzip and then starts with `1F 8B`. Unpacked, it starts with `4D 5A` ("MZ"), like a Windows program. The next two bytes, a little-endian number, are at most 127.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Surf Ice | the viewer that the format was made for |
| NiiVue | a viewer for web pages |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Surf Ice: description of the format](https://github.com/neurolabusc/surf-ice/blob/69f80b6e676ce56d1d99825c3579e59fc1e7e419/mz3/README.md)
- [NiiVue: another reader](https://github.com/niivue/niivue/blob/63f1dbc2a89922ee51ee2964bbb94bb831f8a187/packages/niivue/src/nvmesh-loaders.ts)

## Samples

None recorded yet.

## Original software

- [Surf Ice](https://github.com/neurolabusc/surf-ice)

## Related formats

- [BrainSuite surface (DFS)](../b/brainsuite-dfs.md): surfaces from another program for brain images

## Technical specification

Numbers are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | "MZ" |
| 2 | 2 | contents, one bit for each kind |
| 4 | 4 | number of triangles |
| 8 | 4 | number of points |
| 12 | 4 | number of extra bytes after this header |

| Bit value | Meaning |
|---|---|
| 1 | triangles |
| 2 | points |
| 4 | a colour for each point |
| 8 | values for each point, as floats |
| 16 | values for each point, as doubles |
| 32 | the first set of values is the shade in the folds, 0 dark to 1 light |
| 64 | the extra bytes are a table of colours and names, as JSON |

After the header and the extra bytes come, as far as the bits say so:

1. triangles: three 32-bit numbers of points, counted from 0, counter-clockwise
2. points: x, y and z as floats
3. colours: red, green, blue and alpha, one byte each
4. values: one number for each point, then the next set if there is one

The number of sets isn't stored. It follows from the size of the unpacked file.

The points are in millimetres of the MNI brain space: x to the right, y to the front, z up.

## Open questions and notes

Bits 1 and 2 belong together: a file has both triangles and points or neither. Bits 8 and 16 exclude each other.

The reader in NiiVue names the description above as its source.

## Sources

- [Surf Ice: description of the format](https://github.com/neurolabusc/surf-ice/blob/69f80b6e676ce56d1d99825c3579e59fc1e7e419/mz3/README.md)
- [NiiVue: another reader](https://github.com/niivue/niivue/blob/63f1dbc2a89922ee51ee2964bbb94bb831f8a187/packages/niivue/src/nvmesh-loaders.ts)
