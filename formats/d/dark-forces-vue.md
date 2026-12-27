---
id: dark-forces-vue
name: "Dark Forces movement (VUE)"
also_known_as: ["VUE"]
kinds: ["animation"]
extensions: ["vue"]
mime_types: []
platforms: ["DOS", "Classic Mac OS"]
developers: ["Autodesk", "LucasArts"]
first_released: "<=1995"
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

# Dark Forces movement (VUE)

The path of a 3D object in the game Star Wars: Dark Forces, for example a ship that takes off. The game took the format over from 3D Studio.

## How to recognise it

A text file with lines that begin with `transform`. The first line of the sample in the description is `vue 1`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| The Force Engine | a new engine for the original game files; its source is public |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [DF Specs: VUE files](https://bitcores.neocities.org/df_specs/s_vue.htm)
- [The Force Engine: the reader](https://github.com/luciusDXL/TheForceEngine/blob/38d3d78566ef6655a99e10bc3a98fb396a842f6b/TheForceEngine/TFE_Asset/vueAsset.cpp)

## Samples

None recorded yet.

## Original software

- [Star Wars: Dark Forces](https://archive.org/details/Star_Wars_-_Dark_Forces_1995_LucasArts_K-4984) (LucasArts, 1995) for DOS, the CD
- [Star Wars: Dark Forces, a German demo](https://archive.org/details/dfdemo_g) (January 1995)

None of them was opened for this page.

## Related formats

- [Dark Forces 3D object (3DO)](../d/dark-forces-3do.md): the objects that are moved

## Technical specification

Each step has a line `frame` with its number, and under it one line for each object:

`transform "name" m1 … m9 x y z`

The nine numbers are a matrix for rotation and size. The last three are the position. A file without `frame` lines counts as one step.

In the matrix, H is the direction, P the pitch and R the roll. Each value is multiplied by the size:

| Number | Value |
|---|---|
| 1 | cos H cos R |
| 2 | -sin H cos P + cos H sin R sin P |
| 3 | -sin H sin P - cos H sin R cos P |
| 4 | sin H cos R |
| 5 | cos H cos P + sin H sin R sin P |
| 6 | cos H sin P - sin H sin R cos P |
| 7 | sin R |
| 8 | -cos R sin P |
| 9 | cos R cos P |

The file uses the axes of 3D Studio, with Z up. In the terms of the game the position is X, Z and minus Y.

The description says that a level names the file and the object in its list of objects (`.o`), with lines such as `VUE: TIEDEF.VUE "ID"`.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Star_Wars:_Dark_Forces>
- [DF Specs: VUE files](https://bitcores.neocities.org/df_specs/s_vue.htm)
- [The Force Engine: the reader](https://github.com/luciusDXL/TheForceEngine/blob/38d3d78566ef6655a99e10bc3a98fb396a842f6b/TheForceEngine/TFE_Asset/vueAsset.cpp)
