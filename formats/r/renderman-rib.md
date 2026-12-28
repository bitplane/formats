---
id: renderman-rib
name: "RenderMan Interface Bytestream (RIB)"
also_known_as: ["RIB", "RenderMan RIB file"]
kinds: ["3D model or scene"]
extensions: ["rib"]
mime_types: []
platforms: []
developers: ["Pixar"]
first_released: "<=1988"
date_basis: "sourced limit: Paul Bourke's page names a RenderMan Interface document, version 3.0, of May 1988; whether that version already had the byte stream was not checked"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# RenderMan Interface Bytestream (RIB)

RIB is the file and stream form of Pixar's RenderMan Interface, a set of calls with which a modelling program hands a scene to a renderer. A file is a list of requests such as `Translate`, `Sphere` and `WorldBegin`. It can be plain text, a compact binary code, or a mixture of the two.

## How to recognise it

There is no fixed signature. A text file often begins with the comment `##RenderMan RIB-Structure` or with a `version` request, and has the words `WorldBegin` and `WorldEnd` in it. Bytes with the top bit set outside a string belong to the binary code. The Aqsis reader also accepts a stream packed with gzip.

## Versions and variants

The two codings, text and binary, are not two versions: a reader has to accept both at any point of one file. The request `version` gives the number of the protocol. The specification used for this page is version 3.2 of July 2000.

## What opens it

| Program | What it does |
|---|---|
| Aqsis | open-source renderer; its RIB reader handles text, binary code and gzip |

Pixar's RenderMan is the program for which the format was made.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The RenderMan Interface, version 3.2, Pixar, July 2000 (PDF)](https://paulbourke.net/dataformats/rib/RISpec3_2.pdf): appendix C.2 is the syntax and the binary code, appendix D the conventions for files
- [Page on RIB by Paul Bourke, with a small example](https://paulbourke.net/dataformats/rib/)
- [Summary in the Encyclopedia of Graphics File Formats](https://www.fileformat.info/format/pixarrib/egff.htm)
- [RIB.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FPIXRIB%2FRIB.TXT): "The RenderMan Interface Bytestream Protocol", Pixar, June 1990, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

[Rayshade scene](../r/rayshade-scene.md), [POV-Ray scene](../p/pov-ray-scene.md) and [Radiance scene description](../r/radiance-scene.md) are other scene languages of the same period.

## Technical specification

Text rules

- Space, tab and newline separate the tokens. `#` starts a comment that runs to the end of the line.
- Numbers are whole numbers or reals. Strings stand in double quotes, with `\` as escape character and `\ddd` for an octal character code.
- `[` and `]` enclose an array, of numbers or of strings but not of both. If one number of an array is a real, all are taken as reals.
- Everything else is a name: the name of a request. Its arguments follow, and then pairs of a parameter name in quotes and a value.

Binary code

A byte below octal 200 is an ASCII character. A byte from octal 200 on starts a coded token, except inside a string or in the bytes that belong to a token. Lengths and whole numbers have the most significant byte first.

| Bytes (octal) | What follows |
|---|---|
| 200 + 4d + w | a signed number of w + 1 bytes, of which the last d bytes stand behind the point; w and d are 0 to 3 |
| 220 + w | a string of w bytes, w from 0 to 15 |
| 240 + l | a length of l + 1 bytes, then the string; l from 0 to 3 |
| 244 | an IEEE single, 4 bytes, most significant byte first |
| 245 | an IEEE double, 8 bytes, most significant byte first |
| 246 | one byte: the code of a request that was defined before |
| 310 + l | a length of l + 1 bytes, then so many IEEE singles; l from 0 to 3 |
| 314 | one byte with a code, then a string: from now on this code stands for the request of that name |
| 315 + w | a token of w + 1 bytes, then a string: from now on this token stands for the string; w is 0 or 1 |
| 317 + w | a token of w + 1 bytes: put in the string defined for it |
| others from 247 to 377 | reserved |

Scene

Options for the picture and the camera come first; `WorldBegin` and `WorldEnd` enclose the lights and objects; `FrameBegin` and `FrameEnd` enclose one picture of an animation. `AttributeBegin` and `AttributeEnd` save and restore the state for surfaces and position. The camera's space is left-handed: x points right, y up and z into the picture. Points are row vectors, so a matrix of 16 numbers has the shift in its last row.

## Open questions and notes

The older version 3.1 is said to describe the binary code in its appendix C too; that document was not opened for this page. The Aqsis source agrees with the table above. It takes byte 377 as the end of a stream from a helper program.

- Still to find: the text of versions 3.0 and 3.1

## Sources

- [Aqsis, reader for the tokens](https://github.com/aqsis/aqsis/blob/937ead9ac0c7770bbc5ef843e2356a61e5ad23c1/libs/riutil/ribtokenizer.cpp)
- [Aqsis, input buffer with the gzip test](https://github.com/aqsis/aqsis/blob/937ead9ac0c7770bbc5ef843e2356a61e5ad23c1/libs/riutil/ribinputbuffer.cpp)
- [The RenderMan Interface, version 3.2, Pixar, July 2000 (PDF)](https://paulbourke.net/dataformats/rib/RISpec3_2.pdf)
- [Page on RIB by Paul Bourke, with a small example](https://paulbourke.net/dataformats/rib/)
- [Summary in the Encyclopedia of Graphics File Formats](https://www.fileformat.info/format/pixarrib/egff.htm)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
