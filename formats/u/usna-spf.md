---
id: usna-spf
name: "USNA simple polygon file (SPF)"
also_known_as: ["SPF"]
kinds: ["vector"]
extensions: ["spf"]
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

# USNA simple polygon file (SPF)

Flat shapes with straight edges, as plain text. The United States Naval Academy used it for drawings. The format follows the book "Mathematical Elements for Computer Graphics" by David F. Rogers and J. Alan Adams.

## How to recognise it

By the ending `.spf`. It is a text file without a signature.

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

- [USNA standard graphics (SGF)](../u/usna-sgf.md): lines in space, from the same place

## Technical specification

1. A line with a title.
2. A line with the number of points and the number of polygons.
3. A line for each point: x and y.
4. A line for each polygon: how many points it has, and then their numbers in order. The first point has the number 1.

Numbers are separated by commas. The example in the guide is "polygon with a hole" with 14 points and 2 polygons, and the second polygon is the hole, written as `5,10,11,12,13,14`. IRIS Performer does not cut the hole out.

## Open questions and notes

- The source code of the loader is on the disc of IRIS Performer 2.2. It was not opened; it would settle the open points.

## Sources

- [IRIS Performer Programmer's Guide](https://archive.org/details/manualzilla-id-5665691)
