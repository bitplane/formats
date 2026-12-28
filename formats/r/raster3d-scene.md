---
id: raster3d-scene
name: "Raster3D scene"
also_known_as: ["R3D", "render input"]
kinds: ["3D model or scene"]
extensions: ["r3d"]
mime_types: []
platforms: ["Unix", "macOS", "Windows"]
developers: ["David J. Bacon", "Ethan A. Merritt"]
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
needs: ["samples"]
---

# Raster3D scene

A scene of coloured balls, cylinders and triangles for `render`, the main program of the Raster3D package. Scientists use it for pictures of proteins and other molecules. The file is text.

## How to recognise it

There is no mark. The first line is a title, and the next lines hold numbers only.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Raster3D | the original programs, open source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Raster3D: manual of the program render](http://skuld.bmsc.washington.edu/raster3d/html/render.html)

## Samples

None recorded yet.

## Original software

- [Raster3D 3.0-9](http://skuld.bmsc.washington.edu/raster3d/), the source code, from its makers. The page also has older versions for macOS (3.0-2) and Windows (2.6c).

## Related formats

- [Protein Data Bank format (PDB)](../p/protein-data-bank-pdb.md): the molecules from which the scenes are made

## Technical specification

**Head.** One item stands on each line, in this order:

1. title, up to 80 characters
2. number of tiles across and down
3. pixels in a tile
4. level of smoothing for edges
5. background, three numbers from 0 to 1
6. `T` or `F`: shadows
7. strength of the highlight (Phong power)
8. share of the light that comes from the front
9. share of the light from all sides
10. share of the shine
11. distance of the eye; 4 means four times the narrow side of the scene, 0 no perspective
12. direction to the main light
13. a 4 x 4 matrix on four lines
14. how objects are given, normally 3 for mixed objects
15. three lines with the number formats of triangles, balls and cylinders; `*` is free format

A point is a row vector to the left of the matrix. Its result is divided by the fourth number, so a larger number in the lower right corner makes the scene smaller.

**Objects** follow. Each has a line with the number of its kind, then a line with its values:

| Kind | Values |
|---|---|
| 1 | triangle: three points, colour |
| 2 | ball: centre, radius, colour |
| 3 | cylinder with round ends: point, radius, point, a radius that isn't used, colour |
| 5 | cylinder with flat ends, given in the same way |
| 6 | plane: three points, colour |
| 7 | three normals for the triangle before it |
| 8 | material for all objects that follow: highlight, shine, colour of the shine, transparency and four options |
| 9 | end of the material (kind 8) or of kind 15 |
| 10, 11 | font; label with place, colour and text |
| 13 | a light with a limited reach |
| 14 | curved surface given by ten factors |
| 15 | the objects that follow aren't moved by the matrix |
| 16 | settings for the whole scene, such as fog |

Colours are red, green and blue from 0 to 1. Lines that start with `#` are comments.

## Open questions and notes

Kinds 17 and 18 give a colour or a transparency to each corner of the triangle before them, or to the ends of a cylinder. Kind 19 is like 15 with a different scale.

No independent reader was searched for.

## Sources

- [Raster3D: manual of the program render](http://skuld.bmsc.washington.edu/raster3d/html/render.html)
