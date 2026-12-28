---
id: usna-sgf
name: "USNA standard graphics (SGF)"
also_known_as: ["SGF", "Standard Graphics Format"]
kinds: ["vector", "3D model or scene"]
extensions: ["sgf"]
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

# USNA standard graphics (SGF)

Lines in space, as plain text. The United States Naval Academy used it as its standard format for drawings. The format follows the book "Mathematical Elements for Computer Graphics" by David F. Rogers and J. Alan Adams.

## How to recognise it

By the ending `.sgf`. It is a text file without a signature. A line with `1.0e37` three times ends each drawn line.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| IRIS Performer (IRIX, closed) | came with a loader for it, in source code |

## Documentation

- [IRIS Performer Programmer's Guide](https://archive.org/details/manualzilla-id-5665691) (Silicon Graphics, 1995), chapter 9: the description of the format

## Samples

None recorded yet.

## Original software

- [IRIS Performer 2.2](https://archive.org/details/iris-performer-2-2) (December 1997), for IRIX 6.2 and later: SGI's toolkit with the loader and its source code
- [IRIS Performer 2.2](https://archive.org/details/SGIIRISPerformer22), another copy

None of them was opened for this page.

## Related formats

- [USNA simple polygon file (SPF)](../u/usna-spf.md): polygons, from the same place
- [Eternity SGF picture](../e/eternity-sgf.md) and [Singular picture (SGF)](../s/singular-sgf.md): other formats with the same ending

## Technical specification

Each line of text has x, y and z of a point, with commas between them. The points are joined in their order. Three times `1.0e37` ends the line, and the next point begins a new one. A square:

```
0, 0, 0
1, 0, 0
1, 1, 0
0, 1, 0
0, 0, 0
1.0e37, 1.0e37, 1.0e37
```

## Open questions and notes

- The source code of the loader is on the disc of IRIS Performer 2.2. It was not opened; it would settle the open points.

## Sources

- [IRIS Performer Programmer's Guide](https://archive.org/details/manualzilla-id-5665691)
