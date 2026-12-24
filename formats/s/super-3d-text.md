---
id: super-3d-text
name: "Super 3D text export"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["txt"]
mime_types: []
platforms: ["Macintosh"]
developers: ["Silicon Beach Software"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["a full description", "original software", "date"]
---

# Super 3D text export

Super 3D, an early modelling program for the Macintosh, could write a drawing as text. The file is a list of polygons with their colours and normals.

## How to recognise it

The first line looks like `0; pen 0.0 0.0 0.0`. Later lines begin with the words `normal`, `polygon` and `return`.

## Versions and variants

None recorded.

## What opens it

No program that opens these files was found.

## Documentation

- [Paul Bourke: Super3D Text Export Format](https://paulbourke.net/dataformats/super3d/), an example of a cube with a few remarks; the author had no description

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

[Super 3D drawing](../s/super-3d-drawing.md) is the program's own binary file. Its records for colours, face directions and corners seem to match the words of the text.

## Technical specification

Each line can start with a number and a semicolon. Then come a word and its values:

| Word | Values |
|---|---|
| `pen` | colour, three numbers |
| `normal` | direction of a face, x y z; it also starts a new face |
| `polygon` | one corner of the face, x y z |
| `return` | three numbers; the last line of the example |

In the example each `normal` is followed by the four corners of one side of the cube, and all normals are 0 0 0.

## Open questions and notes

- The range of the colour values and the meaning of `return` are not known.
- The example has two `pen` lines, numbered 0 and 1. The first may be for lines and the second for faces, as in the binary file.

## Sources

- [Paul Bourke: Super3D Text Export Format](https://paulbourke.net/dataformats/super3d/)
