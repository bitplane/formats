---
id: poisson-reconstruction-points
name: "Poisson Surface Reconstruction points"
also_known_as: ["NPTS", "BNPTS", "oriented points"]
kinds: ["3D model or scene"]
extensions: ["npts", "bnpts"]
mime_types: []
platforms: []
developers: ["Michael Kazhdan"]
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
needs: []
---

# Poisson Surface Reconstruction points

Points with a direction each, as input for Michael Kazhdan's program that lays a closed surface through them (Poisson Surface Reconstruction). The points usually come from a 3D scanner.

## How to recognise it

There is no mark and no head. The ending decides how the program reads a file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| PoissonRecon | the original program, open source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PoissonRecon: the manual](https://github.com/mkazhdan/PoissonRecon/blob/e4e4698bdb7085147cfbb8aadc3e74d1d3dbc888/README.md)

## Samples

- [`horse.npts`](https://www.cs.jhu.edu/~misha/Code/PoissonRecon/horse.npts), from the author's page

## Original software

- [PoissonRecon 18.75](https://www.cs.jhu.edu/~misha/Code/PoissonRecon/Version18.75/): the author's page, with programs for Windows and the source
- [PoissonRecon, repository](https://github.com/mkazhdan/PoissonRecon/tree/e4e4698bdb7085147cfbb8aadc3e74d1d3dbc888)

## Related formats

- [PLY Polygon File Format](../p/ply-polygon-file-format.md): the program reads this too and writes its results in it

## Technical specification

Each point has six numbers: x, y and z of its place, then x, y and z of its normal. The number of points isn't stored.

| Ending | Stored as |
|---|---|
| `.bnpts` | 32-bit floats |
| any other, except `.ply` | text with white space between the numbers |

With the option for colours, three more numbers with the colour follow each point.

## Open questions and notes

The manual doesn't name the byte order of the binary form. It also doesn't name the ending `.npts`; that comes from a list of a converter program.

## Sources

- [3D Converter: list of formats](http://3dconverter.synology.me/3doc/formats-f.html)
- [PoissonRecon: the manual](https://github.com/mkazhdan/PoissonRecon/blob/e4e4698bdb7085147cfbb8aadc3e74d1d3dbc888/README.md)
