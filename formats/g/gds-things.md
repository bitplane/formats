---
id: gds-things
name: "GDS \"Things\" object"
also_known_as: ["Things format", "McDonnell-Douglas GDS"]
kinds: ["3D model or scene"]
extensions: ["gds", "000", "inp"]
mime_types: []
platforms: ["SGI IRIX"]
developers: ["McDonnell Douglas"]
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
needs: ["date", "samples", "specification"]
---

# GDS "Things" object

3D objects as plain text. IRIS Performer lists the format under the name "McDonnell-Douglas GDS". IRIS Performer reads only a small part of the format, and only that part is described here.

## How to recognise it

By the ending `.gds`. It is a text file without a signature. The word `YIN` stands before the number of corners. The common format for chip drawings with the ending `.gds` is a different one and binary.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| IRIS Performer (IRIX, closed) | came with a loader for it, in source code |
| 3D Object Converter (Windows, closed) | reads and writes "GDS things object / scene" with the endings `.000` and `.inp`, by its [list of formats](http://3dconverter.synology.me/3doc/formats-f.html) |

## Documentation

- [IRIS Performer Programmer's Guide](https://archive.org/details/manualzilla-id-5665691) (Silicon Graphics, 1995), chapter 9: the description of the format

## Samples

None recorded yet.

## Original software

- [IRIS Performer 2.2](https://archive.org/details/iris-performer-2-2) (December 1997), for IRIX 6.2 and later: SGI's toolkit with the loader and its source code
- [IRIS Performer 2.2](https://archive.org/details/SGIIRISPerformer22), another copy

None of them was opened for this page.

## Related formats

- [GDSII stream](../g/gdsii-stream.md): the chip format with the same ending

## Technical specification

The part that IRIS Performer reads:

1. the word `YIN` and the number of corners
2. x, y and z of each corner, one corner on a line
3. a line with the number 0
4. a line with the number of polygons
5. for each polygon a line with the number 1 and the name of its material, and then the number of its corners and the numbers of the corners, on one or more lines

## Open questions and notes

- The guide says only that "at least one CAD system" uses the format.
- The source code of the loader is on the disc of IRIS Performer 2.2. It was not opened; it would settle the open points.
- That the files `.000` and `.inp` of 3D Object Converter are the same format rests on the name alone.

## Sources

- [IRIS Performer Programmer's Guide](https://archive.org/details/manualzilla-id-5665691)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
