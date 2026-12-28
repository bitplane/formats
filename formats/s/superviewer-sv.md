---
id: superviewer-sv
name: "SuperViewer model (SV)"
also_known_as: ["I3DM model", "SV"]
kinds: ["3D model or scene"]
extensions: ["sv"]
mime_types: []
platforms: ["SGI IRIX"]
developers: ["Silicon Graphics"]
first_released: "<=1995"
date_basis: "sourced limit: the IRIS Performer guide of 1995 describes the format"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples"]
---

# SuperViewer model (SV)

3D models as readable text, used by I3DM, a modelling program by John Kichury of Silicon Graphics that came with IRIS Performer. A model has shapes, materials and pictures for its surfaces. The pictures lie in files of their own.

## How to recognise it

By the ending `.sv`. It is a text file without a signature. Words such as `model`, `endmodel` and `poly3dn` stand at the beginning of lines.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| I3DM (IRIX, closed) | the modelling program; reads and writes the files |
| IRIS Performer (IRIX, closed) | came with a loader for it, in source code |
| 3D Object Converter (Windows, closed) | reads shapes, materials and texture coordinates, by its [list of formats](http://3dconverter.synology.me/3doc/formats-f.html); since version 4.60 of March 2011 |

## Documentation

- [IRIS Performer Programmer's Guide](https://archive.org/details/manualzilla-id-5665691) (Silicon Graphics, 1995), chapter 9: the description of the format

## Samples

The guide prints the beginning of the example `apple.sv`.

## Original software

- [IRIS Performer 2.2](https://archive.org/details/iris-performer-2-2) (December 1997), for IRIX 6.2 and later: SGI's toolkit with the loader and its source code
- [IRIS Performer 2.2](https://archive.org/details/SGIIRISPerformer22), another copy

None of them was opened for this page.

## Related formats

- [Open Inventor scene](../o/open-inventor.md): another 3D format from the same company

## Technical specification

The shapes stand between the lines `model` with a name, and `endmodel`. A file can have many models.

| Line | Meaning |
|---|---|
| `poly3dn` n | a polygon with n corners. A line for each corner follows: position and normal |
| `tmeshn` n | a triangle mesh with n corners, written in the same way |
| `material` n and 13 numbers | before a model: defines material n by its ambient, diffuse and specular colour, its shininess, and the colour of its own light |
| `material` n | inside a model: use this material from here on |
| `texture` n and a file name | before a model: gives a picture file the number n |
| `texture` n | inside a model: use this picture from here on |
| `backface on` or `off` | show or hide faces seen from behind |

With the word `textured` after the number of corners, each corner also has two numbers for its place in the picture.

## Open questions and notes

- The source code of the loader is on the disc of IRIS Performer 2.2. It was not opened; it would settle the open points.

## Sources

- [IRIS Performer Programmer's Guide](https://archive.org/details/manualzilla-id-5665691)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)
