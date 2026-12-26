---
id: kreed-skn
name: "Kreed model (SKN)"
also_known_as: ["X-Tend engine skin"]
kinds: ["3D model or scene"]
extensions: ["skn"]
mime_types: []
platforms: ["Windows"]
developers: ["Burut"]
first_released: "<=2004"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "reverse engineering"]
---

# Kreed model (SKN)

Figures with bones from the shooter Kreed and its engine, X-Tend.

## How to recognise it

Four letters at the start that the reader doesn't check. A name of 64 bytes follows at 6.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [Plugin for Noesis](https://github.com/AlexKimov/xtend-engine-file-formats) | shows the model |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- xtend-engine-file-formats, [fmt_krd_skn.py](https://github.com/AlexKimov/xtend-engine-file-formats/blob/543c22271593482cd17c75c6fdb4081065e69a1d/plugins/noesis/fmt_krd_skn.py) and [SKN.bt](https://github.com/AlexKimov/xtend-engine-file-formats/blob/543c22271593482cd17c75c6fdb4081065e69a1d/templates/010editor/SKN.bt): code of the reader and a template

## Samples

None recorded yet.

## Original software

- [Kreed: Battle for Savitar](https://archive.org/details/kreed_202410) for Windows, in Russian. The package was not opened for this page

## Related formats

- [Kreed font](../k/kreed-font.md)

## Technical specification

Numbers have the low byte first. The coordinates are 4-byte floats.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | signature |
| 4 | 2 | version |
| 6 | 64 | name |
| 70 | 2 | number of meshes |
| 72 | 2 | number of bones |
| 74 | 14 | not known, probably with two places in the file |
| 88 | 68 each | bones: number (2, with sign), unknown (2), name (64) |

The meshes follow the bones. Head of a mesh, 104 bytes:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 68 | name |
| 68 | 2 | number of points v |
| 70 | 2 | number of triangles f |
| 72 | 2 | a number that isn't known |
| 74 | 2 | number of points with weights w |
| 76 | 4 | number of the second triangles g |
| 80 | 24 | unknown (4), size of the data (4), four places (4 each) |

Then the data:

1. f triangles, three point numbers of 2 bytes each, counted from 0.
2. v points of different length, see below.
3. v numbers of 2 bytes, meaning not known.
4. g triangles of the second kind, built like the first.
5. w points with weights, 108 bytes each: six bone numbers (2 each), six weights (4 each), six positions (x, y, z).

A point of step 2:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 12 | normal |
| 12 | 8 | texture place u, v |
| 20 | 36 | nine floats, not known |
| 56 | 2 | number of positions c |
| 58 | 2 | not known |
| 60 | c × 20 | for each: two numbers of 2 bytes (not known), a float (not known), then the position x, y, z |

The reader draws the first triangles with the first position of each point. It leaves out the second triangles and the points with weights.

## Open questions and notes

- The template calls the first 12 bytes of a point X, Y, Z, the plugin reads them as the normal.
- The two unknown numbers in front of each position are probably a bone and something else, the float a weight. Neither file says so.
- The file doesn't seem to name its textures: the plugin takes two fixed ones.
- Reader and template are by the same author. No search for a second reader was made.

## Sources

- Date: the plugin names the game as "Kreed (2004)", [fmt_krd_skn.py](https://github.com/AlexKimov/xtend-engine-file-formats/blob/543c22271593482cd17c75c6fdb4081065e69a1d/plugins/noesis/fmt_krd_skn.py)
- [SKN.bt](https://github.com/AlexKimov/xtend-engine-file-formats/blob/543c22271593482cd17c75c6fdb4081065e69a1d/templates/010editor/SKN.bt)
