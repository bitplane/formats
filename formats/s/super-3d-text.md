---
id: super-3d-text
name: "Super 3D text export"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["txt"]
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Silicon Beach Software"]
first_released: "<=1989"
date_basis: "sourced limit: the manual of another program that names these files"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["documentation", "date"]
---

# Super 3D text export

Super 3D, an early modelling program for the Macintosh, could write a drawing as text. The file is a list of polygons with their colours and normals.

## How to recognise it

The first line looks like `0; pen 0.0 0.0 0.0`. Later lines begin with the words `normal`, `polygon` and `return`.

## Versions and variants

None recorded.

## What opens it

No program that opens these files was found. Whether Super 3D could read its own text again is not known. Vision-3D 1.7 (1989) lists them as an import, with the remark that it is not yet built in.

## Documentation

- [Paul Bourke: Super3D Text Export Format](https://paulbourke.net/dataformats/super3d/), an example of a cube with a few remarks; the author had no description
- [MacWEEK, volume 2, number 36](https://archive.org/details/mac-week-v-2-n-36) (1988): review of Super 3D

## Samples

None recorded yet.

## Original software

- Super 3D 2.5, in its folder on [Apple Reference and Presentations Library, spring 1992](https://discmaster.textfiles.com/browse/29119/) on DiscMaster (not checked: the site refuses automated readers)

It was not opened for this page.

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
- Date: [user manual of Vision-3D 1.7](https://archive.org/details/Macintosh_Garden_Manuals_2021_U-Z) (file `Vision-3D_man`), © 1989
