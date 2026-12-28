---
id: geometry-center-tri
name: "Geometry Center triangles (TRI)"
also_known_as: ["TRI"]
kinds: ["3D model or scene"]
extensions: ["tri"]
mime_types: []
platforms: ["SGI IRIX"]
developers: []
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
needs: ["date", "developer", "samples"]
---

# Geometry Center triangles (TRI)

3D shapes as a bare list of triangles, in plain text. The Geometry Center of the University of Minnesota used it.

## How to recognise it

By the ending `.tri`. It is a text file without a signature. Every line has six numbers.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| IRIS Performer (IRIX, closed) | came with a loader for it, in source code |
| 3D Object Converter (Windows, closed) | reads and writes it, by its [list of formats](http://3dconverter.synology.me/3doc/formats-f.html); since version 4.60 of March 2011 |

## Documentation

- [IRIS Performer Programmer's Guide](https://archive.org/details/manualzilla-id-5665691) (Silicon Graphics, 1995), chapter 9: the description of the format

## Samples

None recorded yet.

## Original software

- [IRIS Performer 2.2](https://archive.org/details/iris-performer-2-2) (December 1997), for IRIX 6.2 and later: SGI's toolkit with the loader and its source code
- [IRIS Performer 2.2](https://archive.org/details/SGIIRISPerformer22), another copy

None of them was opened for this page.

## Related formats

- [RAW triangles (RAW)](../r/raw-triangles.md): a similar list without normals
- [Geomview OOGL file](../g/geomview-oogl.md): another 3D format from the same place

## Technical specification

One line for each corner: x, y and z of the corner, then x, y and z of its normal. Each three lines make a triangle. There is nothing else in the file.

```
1.788180 1.000870 0.135214 0.076169 -0.085488 0.993423
1.574000 0.925908 0.146652 0.089015 -0.086072 0.992304
1.793360 0.634711 0.099409 0.076402 -0.111845 0.990784
```

This is the first triangle of the example `mobrect.tri` in the guide.

## Open questions and notes

- The makers of the loader worked the format out from a few files. There may be more to it.
- The source code of the loader is on the disc of IRIS Performer 2.2. It was not opened; it would settle the open points.

## Sources

- [IRIS Performer Programmer's Guide](https://archive.org/details/manualzilla-id-5665691)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)
