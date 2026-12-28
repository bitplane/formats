---
id: glpaint-pic
name: "GLPaint PIC"
also_known_as: []
kinds: ["raster"]
extensions: ["pic"]
mime_types: []
platforms: []
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["glPaintPIC"]
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "original software", "reverse engineering"]
---

# GLPaint PIC

A picture format known from sample files with the extension `.pic`. It is probably the picture format of GLPaint, a paint program by John Bridges from 1995. GLPaint came with the animation program GLPro, and by 1998 it had true colour, for which the older [Pictor PIC](../p/pcpaint-pic.md) format was extended ([Wikipedia](https://en.wikipedia.org/wiki/PCPaint)). That the sample files come from this program is a conclusion from the name.

## How to recognise it

Extension `.pic`.

Names other tools give it: `GLPaint PIC`.

## Versions and variants

None were found.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| Graphic Workshop Professional (Windows, commercial) | converts it, according to dexvert |

## Documentation

None found yet.

## Samples

- [dexvert samples: glPaintPIC](https://sembiance.com/fileFormatSamples/image/glPaintPIC/)

## Original software

No copy of GLPaint by itself was found. GLPro, which it came with, is on these discs. Whether GLPaint is in the packages is not known, and none of them was opened for this page.

- [Unnamed disc of 23 July 1996](https://archive.org/details/1996_07_23_UNKNOWN_1746130579): `download/glpro/setup.exe`, 768 KB
- [Spel 5](https://archive.org/details/spel-5), May 1997: `CSERVE/PROGRAMS/GLPRO/SETUP.EXE`, 1.2 MB, of 10 October 1996
- [CD-ROM Aktief 3](https://archive.org/details/aktief3), 1997: GLPro for Windows 6.262
- [PCW, April 1998](https://archive.org/details/1998_01_22_PCWAPR98): a folder of 28 MB with GLPro of January 1998, demos and screen savers

[Graphic Workshop Professional](http://www.mindworkshop.com/gwspro.html) can only be used as a viewer.

## Related formats

- [PCPaint and Pictor PIC](../p/pcpaint-pic.md): the format of the older programs by the same author
- [GRASP GL](../g/grasp-gl.md): animations of the program that GLPro followed

## Technical specification

Not written yet.

## Open questions and notes

The PNGCrushCS project has this format on its to-do list, as issue 819.

## Sources

- Date: no source
- [dexvert: `src/format/image/glPaintPIC.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/glPaintPIC.js)
- <http://www.mindworkshop.com/gwspro.html>
- [Wikipedia: PCPaint](https://en.wikipedia.org/wiki/PCPaint): GLPaint and GLPro
