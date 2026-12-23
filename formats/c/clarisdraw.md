---
id: clarisdraw
name: "ClarisDraw"
also_known_as: []
kinds: ["vector"]
extensions: ["cdd"]
mime_types: []
platforms: []
developers: ["Claris"]
first_released: "~1993"
date_basis: "estimate, with a sourced limit of <=1994"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["clarisDraw"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "specification"]
---

# ClarisDraw

Drawings from ClarisDraw, a drawing program by Claris for the Macintosh.

## How to recognise it

On the Macintosh the files have the type `dDRW`. A document starts with the byte `01` and a library with `02`; both have `EXPW` at 4, going by libmwaw.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| libmwaw (LibreOffice import library) | decodes the picture: own ClarisDraw parser; LibreOffice filter added May 2015 |
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://github.com/Sembiance/dexvert/blob/master/SUPPORTED.md>

## Samples

- [dexvert samples: clarisDraw](https://sembiance.com/fileFormatSamples/image/clarisDraw/)

## Original software

None recorded yet.

## Related formats

- [MacDraw](../m/macdraw.md): another drawing format for the Macintosh

## Technical specification

Not written yet.

## Open questions and notes

- libmwaw's source is the best description that was found. It shows that parts of the file are built like those of ClarisWorks.

## Sources

- Date: <https://archive.org/details/claris-claris-draw-1994-07-english-3.5-1.44-mb>
- <https://raw.githubusercontent.com/deepin-community/libmwaw/master/src/lib/README>
- [dexvert: `src/format/image/clarisDraw.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/clarisDraw.js)
- [libmwaw: `ClarisDrawParser.cxx`](https://sourceforge.net/p/libmwaw/libmwaw/ci/master/tree/src/lib/ClarisDrawParser.cxx)
- [TrID definitions](https://mark0.net/soft-trid-e.html)
