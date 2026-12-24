---
id: maxoncad
name: "MaxonCAD (Amiga)"
also_known_as: ["MaxonCAD 2"]
kinds: ["vector"]
extensions: ["mc2", "mcdraw", "mca"]
mime_types: []
platforms: ["Amiga", "NeXT", "Windows"]
developers: ["Maxon"]
first_released: "~1992"
date_basis: "estimate, with a sourced limit of <=1992"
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

Begins with `MXCDDRAW`, then a 32-bit version, 1, and a 32-bit length, with `VARS` at offset 16. The extensions are `.mcdraw`, `.mca` and `.mc2`.

Names other tools give it: `MaxonCAD 2 drawing`.

## Versions and variants

All samples have version 1.

The program also came out for the NeXT under the name Acadamy, sold by another company, and the two can read each other's files. A Windows version was announced for CeBIT 1993. Both are from [messages in a newsgroup](https://discmaster.textfiles.com/view/29330/Peanuts-1.iso/Usenet/Usenet.tgz/Usenet.tar/news/1993/de.comp.sys.next-93/MaxonCad%20fuer%20NeXT%09%5BMatthias%20Zepf%5D.gz/MaxonCad%20fuer%20NeXT%09%5BMatthias%20Zepf%5D) in March 1993.

TrID also knows files for fonts (`.mcfont`) and libraries (`.mclib`).

## What opens it

No reader was found. dexvert recognises the files but cannot convert them.

## Documentation

None found.

## Samples

- [dexvert samples: maxonCADDrawing](https://sembiance.com/fileFormatSamples/image/maxonCADDrawing/)
- 92 files on [DiscMaster](https://discmaster.textfiles.com/search?format=maxonCADDrawing), dated 1992 to 1997

## Original software

No copy was found. A search of archive.org for "maxoncad" gives six results, among them the magazine [Amiga Magazin 9/1994](https://archive.org/details/amiga-magazin-1994-09); the ones looked at are magazines and not the program.

## Related formats

None recorded yet.

## Technical specification

No description was found. This is from five samples.

Numbers have the high byte first. After the 16-byte header the file is a chain of blocks: four letters, a 32-bit length, and the contents, which can be more blocks.

| Block | Contents |
|---|---|
| `VARS` | settings, in blocks `ORIG` (origin), `RULR` (ruler), `GRID` and `AXIS` |
| `PENS` | a `PEN ` block of 10 bytes for each pen, starting with its number |
| `LIBS` | empty in the samples |
| `FONS` | a `FONT` block for each font: a number and a file name, such as `stdprop.mcfont` |
| `LYRS` | a `LAYR` block for each layer: a number, flags and its name |
| `GO2D` | the drawing |

In the drawing, a `LINE` is 24 bytes: the numbers of its layer and its pen, then x and y of both ends as 4-byte floating-point numbers. A `GRP ` block is a group: 26 bytes, then the blocks of its members. Other kinds of object were not in the samples.

So colours and line widths belong to pens, and every object names a pen and a layer.

## Open questions and notes

- dexvert's notes say that 92 different files are on DiscMaster.

## Sources

- Date limit: a sample from 1992 on [DiscMaster](https://discmaster.textfiles.com/search?format=maxonCADDrawing)
- [Newsgroup messages of March 1993](https://discmaster.textfiles.com/view/29330/Peanuts-1.iso/Usenet/Usenet.tgz/Usenet.tar/news/1993/de.comp.sys.next-93/MaxonCad%20fuer%20NeXT%09%5BMatthias%20Zepf%5D.gz/MaxonCad%20fuer%20NeXT%09%5BMatthias%20Zepf%5D)
- [dexvert: `src/format/image/maxonCADDrawing.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/maxonCADDrawing.js)
- [TrID definitions](https://mark0.net/soft-trid-deflist.html)
