---
id: lisp-machine-bitmap
name: "Lisp Machine Bitmap"
also_known_as: []
kinds: ["raster"]
extensions: ["lispm"]
mime_types: []
platforms: []
developers: []
first_released: "~1984"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Lisp Machine Bitmap"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["lispMachineBitmap"]
opened_by: "library"
status: draft
needs: ["date", "versions", "specification"]
---

# Lisp Machine Bitmap

Lisp Machine Bitmap is a bitmap graphics format from TI Explorer and Symbolics lisp machines.

## How to recognise it

Names other tools give it: `Lisp Machine bit-array-file`, `Lisp Machine bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads, with conditions |
| netpbm lispmtopgm | decodes the picture |
| lispmtopgm | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [lispmtopgm](https://netpbm.sourceforge.net/doc/lispmtopgm.html)

## Documentation

None found yet.

## Samples

- [dexvert samples: lispMachineBitmap](https://sembiance.com/fileFormatSamples/image/lispMachineBitmap/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Lisp_Machine_Bitmap), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/lispMachineBitmap.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/lispMachineBitmap.js)
