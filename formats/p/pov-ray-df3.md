---
id: pov-ray-df3
name: "POV-Ray DF3 density file"
also_known_as: ["density file"]
kinds: ["texture", "scientific or geospatial"]
extensions: ["df3"]
mime_types: []
platforms: ["DOS", "Windows", "Classic Mac OS", "macOS", "Unix", "Amiga"]
developers: ["POV-Ray Team"]
first_released: ""
date_basis: "no source"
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

# POV-Ray DF3 density file

A block of values in three dimensions for the ray tracer POV-Ray. A scene uses it as a pattern, above all for clouds, smoke, nebulas and scans of the inside of things.

## How to recognise it

There is no signature. The product of the first three numbers, times 1, 2 or 4, plus 6, is the size of the file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [POV-Ray](https://www.povray.org/) | reads it with `density_file df3 "name.df3"` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [POV-Ray 3.6.1 documentation, density file](https://www.povray.org/documentation/view/3.6.1/374/), by the maker

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

All numbers are whole numbers without a sign, with the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | size along x |
| 2 | 2 | size along y |
| 4 | 2 | size along z |
| 6 | | the values, x × y × z of them |

A value has 1, 2 or 4 bytes. Nothing in the file tells which: POV-Ray works it out from the size of the file. The smallest value stands for 0.0, the largest that fits for 1.0.

In a scene the block always fills the cube from <0,0,0> to <1,1,1>, whatever its size. Outside of it the pattern is 0. The word `interpolate` smooths between the values: 0 not at all, 1 linear, 2 cubic.

## Open questions and notes

- The document doesn't say in which order the values run.

## Sources

- Date: no source
- [POV-Ray](https://en.wikipedia.org/wiki/POV-Ray)
- [POV-Ray 3.6.1 documentation, density file](https://www.povray.org/documentation/view/3.6.1/374/)
