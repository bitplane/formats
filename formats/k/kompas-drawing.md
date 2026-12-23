---
id: kompas-drawing
name: "KOMPAS drawing"
also_known_as: []
kinds: ["vector"]
extensions: ["cdw", "frw"]
mime_types: []
platforms: ["Windows"]
developers: ["ASCON"]
first_released: "~1997"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["kompasDrawing"]
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "specification", "samples"]
---

# KOMPAS drawing

Drawings from KOMPAS, a Russian computer-aided design program by ASCON. `.cdw` is a drawing on a sheet and `.frw` a fragment without a sheet. The matching 3D files are `.m3d` for parts and `.a3d` for assemblies.

## How to recognise it

- Newer files are ZIP archives (`PK 03 04`) whose first file is called `FileInfo`.
- Older files begin with `KF` (`4B 46`).

Names other tools give it: `KOMPAS Drawing`, `KOMPAS Drawing (Unicode)`, `KOMPAS-3D Fragment`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Older | not found | Starts with `KF`, no ZIP. TrID tells two kinds apart by whether the text inside is Unicode | [TrID](https://mark0.net/soft-trid-deflist.html) |
| Newer | not found | ZIP; TrID's name for the 3D files puts the change around version 15 | [TrID](https://mark0.net/soft-trid-deflist.html) |

## What opens it

| Program | What it does |
|---|---|
| [KOMPAS-3D viewer](https://github.com/turovnikoff/kompas-3d-viewer) (source readable, all rights reserved) | reads lines, circles, arcs, text and sizes from newer drawings, and exports DXF. The author lists what it misses: sheet frame, hatching, line styles, layers, colours |
| [KompasFileReader](https://github.com/kozintsev/KompasFileReader) (Apache-2.0) | reads the data fields, not the drawing; for versions 16 and 17 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FORMAT.md](https://github.com/turovnikoff/kompas-3d-viewer/blob/main/FORMAT.md) of the KOMPAS-3D viewer, in Russian: what its author worked out from files of versions 20, 21 and 24. Section 9 is about drawings

## Samples

None found.

## Original software

- Can export DXF, through the viewer

## Related formats

- [ZIP](https://fileformats.archiveteam.org/wiki/ZIP): the outer file
- DXF: what the viewer exports
- [KOMPAS-3D model](../k/kompas-3d-model.md): 3D parts and assemblies from the same program

## Technical specification

From the viewer's notes, for newer files:

- `FileInfo` in the ZIP holds the program version and file type as text. `Preview` holds a small picture.
- `Contents` holds the drawing. It starts with `KF`, followed by many zlib streams one after another, with no lengths between them.
- Inside, each object is a record with a class number and 64-bit floating-point values. A line is x1, y1, x2, y2. A circle or arc is a centre, a direction, two radii, and start and end angles.
- Each view has its own scale, rotation and position on the sheet.

Older drawings are not described there.

## Open questions and notes

- The licence of the KOMPAS-3D viewer forbids using it without permission.

## Sources

- Date: no source
- <https://github.com/turovnikoff/kompas-3d-viewer>
- <https://github.com/kozintsev/KompasFileReader>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (KOMPAS Drawing)
