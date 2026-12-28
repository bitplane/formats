---
id: showcase-sgo
name: "Showcase 3D object (SGO)"
also_known_as: ["Silicon Graphics Object", "IRIS Showcase SGO"]
kinds: ["3D model or scene"]
extensions: ["sgo"]
mime_types: []
platforms: ["IRIX"]
developers: ["Silicon Graphics"]
first_released: "<=1993"
date_basis: "sourced limit: the copyright year of Silicon Graphics' description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Showcase 3D object (SGO)

SGO (Silicon Graphics Object) is a simple binary format for coloured surfaces with normals. Silicon Graphics used it for 3D objects in its presentation program IRIS Showcase.

## How to recognise it

The first four bytes are `00 00 54 24` (hexadecimal): the number 5424 as a 32-bit word with the most significant byte first.

## Versions and variants

None recorded.

## What opens it

No program that opens these files today was found.

## Documentation

- [Description in the Encyclopedia of Graphics File Formats](https://www.fileformat.info/format/sgo/egff.htm)
- [Silicon Graphics' own description, 1993](http://web.archive.org/web/2015id_/http://www.fileformat.info/format/sgo/spec/9063472f54e9479289184c8f356785c7/text.txt), an archive copy; it ends with a small program in C that writes a file. By the encyclopedia the text is also appendix C of the "IRIS Showcase User's Guide"
- [SGO.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FSGO%2FSGO.TXT): Silicon Graphics' own description, on the companion CD of the Encyclopedia of Graphics File Formats, 1996
- [IRIS Performer Programmer's Guide](https://archive.org/details/manualzilla-id-5665691) (1995), chapter 9: a description of the same layout

## Samples

None recorded yet.

## Original software

- [IRIS Performer 2.2](https://archive.org/details/iris-performer-2-2) (December 1997), for IRIX 6.2 and later: it came with a loader for the files, in source code. It was not opened for this page.

## Related formats

[Open Inventor scene](../o/open-inventor.md) is the later 3D format of the same company.

## Technical specification

The file is a list of 32-bit words. After the first word come the parts of the object, one after another. Each begins with a code.

| Code | Part |
|---|---|
| 1 | list of quadrilaterals |
| 2 | list of triangles |
| 3 | triangle mesh |
| 4 | end of the file; nothing comes after it |

**Lists.** The second word is the number of words in the data; the code and this word don't count. The data are the corners. Each has nine 32-bit floating-point numbers, thus 36 bytes: the normal (x, y, z), the colour (red, green, blue, from 0 to 1) and the position (x, y, z). Four corners make a quadrilateral, three a triangle.

**Mesh.** The second word is again the number of words in the data. The next one is the number of words that the corners take, nine for each. The corners follow as above, and then the instructions. An instruction has a code, a count, and as many references to corners. A reference is the position of a corner in bytes, counted from the first corner; the third corner has the number 72.

| Instruction | Meaning |
|---|---|
| 1 | begin a strip |
| 2 | swap the last two corners |
| 3 | end the strip and begin a new one |
| 4 | end of the mesh |

The instruction 4 has no count after it in the examples of the description.

## Open questions and notes

- The two descriptions differ. The encyclopedia gives a mark of two bytes, 18 bytes for a corner, and numbers of corners instead of positions in bytes. This page follows Silicon Graphics' text and the example program in it.
- One example in Silicon Graphics' text gives a number of words that doesn't fit its own sum.
- No source code of a reader was found in a search in December 2026.

## Sources

- [Description in the Encyclopedia of Graphics File Formats](https://www.fileformat.info/format/sgo/egff.htm)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
- Date: [SGO.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FSGO%2FSGO.TXT)
- [IRIS Performer Programmer's Guide](https://archive.org/details/manualzilla-id-5665691)
