---
id: maxoncad
name: "MaxonCAD (Amiga)"
also_known_as: ["MaxonCAD 2"]
kinds: ["vector"]
extensions: ["mc2"]
mime_types: []
platforms: ["Amiga"]
developers: []
first_released: "~1992"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["maxonCADDrawing"]
opened_by: "nothing found"
status: researched
needs: ["date", "versions", "specification", "original software", "reverse engineering", "documentation"]
---

# MaxonCAD (Amiga)

Drawings from MaxonCAD 2, a CAD program for the Amiga.

## How to recognise it

Begins with `MXCDDRAW`, with `VARS` at offset 16. The extension is `.mc2`.

Names other tools give it: `MaxonCAD 2 drawing`.

## Versions and variants

None recorded yet.

## What opens it

No reader was found. dexvert recognises the files but cannot convert them.

## Documentation

None found.

## Samples

- [dexvert samples: maxonCADDrawing](https://sembiance.com/fileFormatSamples/image/maxonCADDrawing/)

## Original software

No copy was found. A search of archive.org for "maxoncad" gives six results, among them the magazine [Amiga Magazin 9/1994](https://archive.org/details/amiga-magazin-1994-09); the ones looked at are magazines and not the program.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- dexvert's notes say that 92 different files are on DiscMaster.

## Sources

- Date: no source
- [dexvert: `src/format/image/maxonCADDrawing.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/maxonCADDrawing.js)
- [TrID definitions](https://mark0.net/soft-trid-deflist.html)
