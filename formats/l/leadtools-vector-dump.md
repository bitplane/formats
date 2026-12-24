---
id: leadtools-vector-dump
name: "LEADTOOLS Vector Dump"
also_known_as: ["LEAD VEC"]
kinds: ["vector"]
extensions: ["vec"]
mime_types: []
platforms: ["Windows"]
developers: ["LEAD Technologies"]
first_released: "unknown"
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "second reader"]
---

# LEADTOOLS Vector Dump

The internal vector file of LEADTOOLS, a set of libraries for programmers. It keeps everything that the vector part of the toolkit can hold, and is quick to write, so that programs can use it for undo and redo.

## How to recognise it

No signature was found. Many other formats use the ending `.vec`.

## Versions and variants

Versions 12 and 13. LEAD says that the toolkit stays compatible with both.

## What opens it

| Program | What it does |
|---|---|
| LEADTOOLS (Vector Imaging Pro) | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Vector formats](https://www.leadtools.com/help/leadtools/v17/main/api/dllaux/vecfmt.htm), in the help of LEADTOOLS 17

## Samples

None recorded yet.

## Original software

LEADTOOLS Vector Imaging Pro. The library file for the format is LFVEC.

## Related formats

- [ABC (LEADTOOLS)](../a/abc-leadtools.md), a picture format of the same toolkit

## Technical specification

The layout isn't published. The help lists the content: layers, groups and these objects, all of which can be loaded and saved:

arcs, chords, circles, clones, ellipses, elliptical arcs, Bézier curves in one run, lines, pies, mixed runs of lines and curves, polygons, polylines, pixel pictures, rectangles, splines, text and vertices.

In the programming interface the format has the number 144 (`FILE_VECTOR_DUMP`). LEADTOOLS turns the drawing into pixels at 24 bits for each.

## Open questions and notes

The bytes of the format are not known.

## Sources

- Date: no source
- [Vector formats](https://www.leadtools.com/help/leadtools/v17/main/api/dllaux/vecfmt.htm)
