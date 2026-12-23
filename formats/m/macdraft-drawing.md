---
id: macdraft-drawing
name: "MacDraft drawing"
also_known_as: []
kinds: ["vector"]
extensions: ["mdd"]
mime_types: []
platforms: ["Mac"]
developers: ["Innovative Data Design", "Microspot"]
first_released: "1984"
date_basis: "sourced; first release of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["macDraftDrawing"]
opened_by: "open tool"
status: researched
needs: ["specification", "samples"]
---

# MacDraft drawing

Drawings from MacDraft, a drafting program for the Macintosh. It was first made by Innovative Data Design and later taken over by Microspot.

## How to recognise it

- Version 1 files begin with `00 02 00 00 00 02 02 62 02 62`.
- Version 4 and 5 files begin with `MDDC20`.

Names other tools give it: `MacDraft drawing` (extension `.mdd`).

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| MacDraft 1 | 1984 | First release of the program | [Wikipedia](https://en.wikipedia.org/wiki/MacDraft) |
| MacDraft 4 and 5 | not found | A new layout. Libraries of shapes are kept in similar files | [libmwaw](https://github.com/deepin-community/libmwaw/blob/master/src/lib/MacDraft5Parser.cxx) |

## What opens it

| Program | What it does |
|---|---|
| [libmwaw](https://github.com/deepin-community/libmwaw) (used by LibreOffice) | reads versions 1, 4 and 5 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. libmwaw's source is the only description.

- [MacDraft on Wikipedia](https://en.wikipedia.org/wiki/MacDraft): about the program

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [MacDraw](../m/macdraw.md): Apple's own drawing program of the same time

## Technical specification

Not written yet.

## Open questions and notes

- libmwaw says nothing about versions 2 and 3.

## Sources

- Date: <https://en.wikipedia.org/wiki/MacDraft>
- [libmwaw: `MacDraftParser.cxx`](https://github.com/deepin-community/libmwaw/blob/master/src/lib/MacDraftParser.cxx)
- [libmwaw: `MacDraft5Parser.cxx`](https://github.com/deepin-community/libmwaw/blob/master/src/lib/MacDraft5Parser.cxx)
- [libmwaw: `MWAWDocument.hxx`](https://github.com/deepin-community/libmwaw/blob/master/inc/libmwaw/MWAWDocument.hxx)
- [TrID definitions](https://mark0.net/soft-trid-deflist.html)
