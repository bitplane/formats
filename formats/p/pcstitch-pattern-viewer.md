---
id: pcstitch-pattern-viewer
name: "PCStitch Pattern Viewer file (PVF)"
also_known_as: ["Pattern Viewer Data File"]
kinds: ["vector"]
extensions: ["pvf"]
mime_types: []
platforms: ["Windows"]
developers: ["M&R Technologies"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# PCStitch Pattern Viewer file (PVF)

A page to print, sold by PatternsOnline, the shop of M&R Technologies. Inside is a PDF, with a small picture and a few texts in front. It isn't a chart that can be edited: that is the [PCStitch pattern](pcstitch-pattern.md). A PVF can be for any craft.

## How to recognise it

The text `Pattern Viewer Data File` at the start.

## Versions and variants

None recorded. The maker's Pattern Viewer opens it from version 7.1 on.

## What opens it

| Program | What it does |
|---|---|
| [pvfViewer](https://github.com/KDE/pvfviewer) (KDE, GPL) | shows it, and saves the PDF |
| PCStitch Pattern Viewer, free from the maker | shows and prints it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [pvfViewer: `ViewerTab.cpp`](https://github.com/KDE/pvfviewer/blob/0388a1e1d10a429b9ee0fdfcb7576e076b4c291c/src/ViewerTab.cpp), a reader
- [PatternsOnline: Pattern Viewer Info](https://www.patternsonline.com/Help/PVFInfo.aspx), on what it is for

## Samples

- [PatternsOnline: one design as PVF and as PAT](https://www.patternsonline.com/Help/PVFInfo.aspx)

## Original software

- [PCStitch Pattern Viewer](https://www.pcstitch.com/) at the maker

## Related formats

- [PCStitch pattern](pcstitch-pattern.md)

## Technical specification

Numbers have their low byte first. A text has a 2-byte length in front.

| Order | Size | Meaning |
|---|---|---|
| 1 | 24 | `Pattern Viewer Data File` |
| 2 | 12 | not known. pvfViewer's author thinks of a version |
| 3 | 30 | text about the licence |
| 4 | 23 | not known |
| 5 | varies | designer |
| 6 | varies | copyright |
| 7 | varies | title |
| 8 | varies | a text that was empty in all files its author saw |
| 9 | varies | website |
| 10 | 4, then that many | small picture. pvfViewer lets its toolkit find out the type |
| 11 | 4, then that many | the PDF |

## Open questions and notes

None recorded yet.

## Sources

- Date: not found
- [pvfViewer: `ViewerTab.cpp`](https://github.com/KDE/pvfviewer/blob/0388a1e1d10a429b9ee0fdfcb7576e076b4c291c/src/ViewerTab.cpp)
- [PatternsOnline: Pattern Viewer Info](https://www.patternsonline.com/Help/PVFInfo.aspx)
