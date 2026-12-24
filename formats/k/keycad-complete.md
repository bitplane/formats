---
id: keycad-complete
name: "KeyCAD Complete"
also_known_as: []
kinds: ["vector"]
extensions: ["kcf", "lib"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["SoftKey"]
first_released: "1992"
date_basis: "sourced limit: samples from February 1992"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["keyCADCompleteDrawing"]
opened_by: "nothing found"
status: researched
needs: ["specification", "reverse engineering"]
---

# KeyCAD Complete

The drawing file of KeyCAD Complete, a computer-aided design program for DOS and Windows. SoftKey sold the Windows version in 1994.

## How to recognise it

Files begin with `0F` and the text `KeyCad Drawing`, then `1A`. The first byte is the length of the text.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| KeyCAD Complete 1.0 for Windows | 1994 | not found | [archive.org](https://archive.org/details/key-cad-complete-1) |

Other KeyCAD programs use other formats: KeyCAD 1 (`.key`) and KeyCAD Deluxe for Windows 3 (`.kcw`, an OLE file), according to [TrID](https://mark0.net/soft-trid-deflist.html).

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`KEYCAD.HLP`](https://discmaster.textfiles.com/view/17144/TestDrive%20Windows%201993%20Fall.iso/cad/keycad.hlp), the help text of the DOS program: the commands, not the file. It is packed: a byte with the high bit set stands for a space and the letter in the other seven bits

## Samples

- [dexvert samples: keyCADCompleteDrawing](https://sembiance.com/fileFormatSamples/image/keyCADCompleteDrawing/)
- 43 files on [DiscMaster](https://discmaster.textfiles.com/search?format=keyCADCompleteDrawing): 20 drawings and 23 symbol libraries, dated 1992 to 1995

## Original software

- [KeyCAD Complete for Windows 1.0](https://archive.org/details/key-cad-complete-1), SoftKey, 1994, one floppy disk. It writes the format.

## Related formats

- [KeyCAD](https://fileformats.archiveteam.org/wiki/KeyCAD): the wiki's page on the wider family
- [KeyCAD drawing](../k/keycad-drawing.md): the first versions
- [KeyCAD Deluxe](../k/keycad-deluxe.md): version 3

## Technical specification

The layout is not known. A symbol library (`.lib`) starts with the same text as a drawing, and the names of its symbols follow.

The [help](https://discmaster.textfiles.com/view/17144/TestDrive%20Windows%201993%20Fall.iso/cad/keycad.hlp) names what a drawing can hold: layers, called pens, with a colour each; fill patterns; splines; dimensions; symbols kept in the drawing or in a library; and text in one of two fonts, which are files of their own. The program can also use DXF.

## Open questions and notes

- No open reader was found.

## Sources

- Date: a sample from 17 February 1992 on [DiscMaster](https://discmaster.textfiles.com/search?format=keyCADCompleteDrawing)
- [`KEYCAD.HLP`](https://discmaster.textfiles.com/view/17144/TestDrive%20Windows%201993%20Fall.iso/cad/keycad.hlp)
- [dexvert: `src/format/image/keyCADCompleteDrawing.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/keyCADCompleteDrawing.js)
- <https://archive.org/details/key-cad-complete-1>
- [TrID definitions](https://mark0.net/soft-trid-deflist.html) (`kcf-kc`)
