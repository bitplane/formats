---
id: orbiter-elevation-tile
name: "Orbiter elevation tile"
also_known_as: ["ELV"]
kinds: ["scientific or geospatial"]
extensions: ["elv"]
mime_types: []
platforms: ["Windows"]
developers: ["Martin Schweiger"]
first_released: "<=2016"
date_basis: "sourced limit: Orbiter 2016 was the first with heights"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "mime type"]
---

# Orbiter elevation tile

The heights of a square piece of a planet's surface, for the space flight simulator Orbiter. The heights form a grid of 259 x 259 points.

## How to recognise it

The files begin with `ELE` and a byte with the value 1. Then comes the number 100.

## Versions and variants

Files in the folder `Elev_mod` have the same layout. They hold only changes: a point with the highest value of its type stays as it is.

## What opens it

| Program | What it does |
|---|---|
| [Orbiter](https://github.com/orbitersim/orbiter) | The simulator; its tool `tileedit` shows and changes the heights |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Orbiter Developer Manual, chapter on planets](https://github.com/orbitersim/orbiter/blob/263bf5d3f753cb04d70f22b6e9e93c8256602d44/Doc/Orbiter%20Developer%20Manual/PLANETS.tex): the section on the elevation tile file.
- [elvread.m](https://github.com/orbitersim/orbiter/blob/263bf5d3f753cb04d70f22b6e9e93c8256602d44/Utils/tileedit/matlab/elvread.m) and [elvwrite.m](https://github.com/orbitersim/orbiter/blob/263bf5d3f753cb04d70f22b6e9e93c8256602d44/Utils/tileedit/matlab/elvwrite.m): a reader and a writer for MATLAB.

## Samples

None recorded yet.

## Original software

Orbiter, with the tool `tileedit`.

## Related formats

- [Orbiter planet texture](../o/orbiter-planet-texture.md) holds the pictures for the same squares, and its `.tree` archives can hold these files too.

## Technical specification

Numbers are little endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `ELE`, 1 |
| 4 | 4 | size of the header, 100 |
| 8 | 4 | type of the values: 0 none, 8 unsigned bytes, -16 signed 16-bit numbers |
| 12 | 4 + 4 | columns and rows, 259 each |
| 20 | 4 + 4 | width of the border, 1 each |
| 28 | 8 | factor |
| 36 | 8 | base |
| 44 | 8 + 8 | latitude from, to, in radians |
| 60 | 8 + 8 | longitude from, to, in radians |
| 76 | 8 x 3 | lowest, highest and mean height in metres |

The numbers of 8 bytes are floating point.

The values follow row by row from the south-west corner. The height in metres above the planet's mean radius is value x factor + base. With type 0 no values follow, and every point has the base as its height.

Neighbouring squares share points. The outermost row and column on each side lie beyond the edge of the square.

## Open questions and notes

- The manual names the types -8 and 16 too, and says that they aren't used.
- The MATLAB reader leaves the factor out. The manual counts it in.

## Sources

- Date: [Orbiter (simulator)](https://en.wikipedia.org/wiki/Orbiter_(simulator)), Wikipedia.
- [Orbiter Developer Manual, chapter on planets](https://github.com/orbitersim/orbiter/blob/263bf5d3f753cb04d70f22b6e9e93c8256602d44/Doc/Orbiter%20Developer%20Manual/PLANETS.tex)
- [elvread.m](https://github.com/orbitersim/orbiter/blob/263bf5d3f753cb04d70f22b6e9e93c8256602d44/Utils/tileedit/matlab/elvread.m)
- [elvwrite.m](https://github.com/orbitersim/orbiter/blob/263bf5d3f753cb04d70f22b6e9e93c8256602d44/Utils/tileedit/matlab/elvwrite.m)
