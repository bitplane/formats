---
id: open-inventor
name: "Open Inventor scene"
also_known_as: ["IRIS Inventor", "SGI Inventor", "Inventor file"]
kinds: ["3D model or scene"]
extensions: ["iv"]
mime_types: []
platforms: ["IRIX", "Unix", "Windows"]
developers: ["Silicon Graphics"]
first_released: "<=1992"
date_basis: "sourced limit: the text on release 1.0 bears the date November 1992 at the foot of its pages"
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

# Open Inventor scene

Open Inventor is a library for 3D scenes by Silicon Graphics. It stores a scene as a tree of nodes, in text or in binary form. The first version of VRML uses the same text syntax.

## How to recognise it

The first line starts with `#Inventor`, a version and the kind of file:

- `#Inventor V1.0 ascii` or `#Inventor V2.1 ascii`
- `#Inventor V1.0 binary` or `#Inventor V2.1 binary`

Programs may pad the line with blanks. It has at most 80 characters.

## Versions and variants

Coin knows the versions 1.0, 2.0, 2.1, 2.4 and 2.5, each as text and binary. It also opens files packed with gzip.

VOIV, "VoxelGeo OpenInventor", is a reduced kind of the text form for the program VoxelGeo. It has only simple shapes, no tables of values and no real groups, but texts can be written into the scene. Its files usually end in iv too. This comes from the description of [FME's writer for it](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/voiv/voiv.htm), which was still a preview in 2019.

## What opens it

| Program | What it does |
|---|---|
| Coin | free library that reads and writes these files, a separate implementation of the Open Inventor interface |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [How to write an IRIS Inventor file translator, release 1.0, by Silicon Graphics](https://paulbourke.net/dataformats/inventor/)
- [Coin's list of headers](https://github.com/coin3d/coin/blob/4aed145f7c3b1b5d1b39fb625695b53e3dfa9720/src/misc/SoDB.cpp)
- [Coin's reader for nodes](https://github.com/coin3d/coin/blob/4aed145f7c3b1b5d1b39fb625695b53e3dfa9720/src/misc/SoBase.cpp) and [its helper](https://github.com/coin3d/coin/blob/4aed145f7c3b1b5d1b39fb625695b53e3dfa9720/src/misc/SoBaseP.cpp)
- [Coin's reader for fields](https://github.com/coin3d/coin/blob/4aed145f7c3b1b5d1b39fb625695b53e3dfa9720/src/fields/SoFieldData.cpp), [single fields](https://github.com/coin3d/coin/blob/4aed145f7c3b1b5d1b39fb625695b53e3dfa9720/src/fields/SoField.cpp) and [lists](https://github.com/coin3d/coin/blob/4aed145f7c3b1b5d1b39fb625695b53e3dfa9720/src/fields/SoMField.cpp)
- [Coin's reader for numbers and strings](https://github.com/coin3d/coin/blob/4aed145f7c3b1b5d1b39fb625695b53e3dfa9720/src/io/SoInput.cpp)
- [TRANS2_0.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FSGIINV%2FTRANS2_0.TXT): "How to Write an Open Inventor File Translator", release 2.0, February 1994, on the companion CD of the Encyclopedia of Graphics File Formats, 1996
- [TRANS1_0.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FSGIINV%2FTRANS1_0.TXT): the text for release 1.0, on the companion CD of the Encyclopedia of Graphics File Formats, 1996
- [The Inventor Mentor](https://archive.org/details/inventormentorpr0000wern): the book on programming with release 2, 1994

## Samples

None recorded yet.

## Original software

- [Open Inventor 3D Toolkit 2.1.2](https://archive.org/details/SGIOpenInventor3DToolkit212) (Silicon Graphics, IRIX): CD image
- [Open Inventor 2.1.5](https://archive.org/details/sgi_Open_Inventor_2.1.5_for_IRIX_6.2__6.3__6.4_and_6.5) (Silicon Graphics, IRIX 6.2 to 6.5): CD image
- [Open Inventor games](https://archive.org/details/openinventor_games) (1994): games made with Open Inventor 2.0, with their source

## Related formats

- [VRML](../v/vrml.md): grew out of this format

## Technical specification

**Text form.** A node is a class name with its fields in braces:

`Cube { width 2 height 1 depth 3 }`

| Thing | How it is written |
|---|---|
| Fields | in any order. Fields with their usual value can be left out. |
| Lists | in square brackets with commas; a comma after the last value is allowed |
| Strings | in double quotes |
| Choices | by name or by number; sets of flags as `(A \| B)` |
| Colours | red, green, blue from 0 to 1 |
| Rotations | an axis of three numbers and an angle in radians |
| Matrices | 16 numbers in rows |
| Ignored fields | a `~` after the value |
| Names | `DEF name` before a node; `USE name` puts the same node in again |
| Other files | `File { name "part.iv" }` |
| Comments | from `#` to the end of the line |

**Binary form.** The first line is the same text. After it, all numbers are big-endian and everything takes a multiple of 4 bytes, even a 16-bit value. A string is a 32-bit length and the characters, padded to a multiple of 4.

A node is stored like this:

| Part | Contents |
|---|---|
| Class name | a string. `DEF` with a name, or `USE`, can stand in front, also as strings. |
| Flags | 32 bits, only in versions after 2.0: 1 engine, 2 group |
| Number of fields | 32 bits. The lowest byte is the count, the next byte holds flags. If a flag says that the class is not built in, a description of its fields follows. |
| Fields | for each: name, value, then 32 bits of flags (1 ignored, 2 connected, 4 usual value) |

The value of a list starts with the number of its items.

## Open questions and notes

- The binary form comes from Coin's source code alone. The document of Silicon Graphics that we read describes the text form.
- A comment in Coin says that some binary files of version 1.0 end with `FFFFFFFF`.

## Sources

- Date: [TRANS1_0.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FSGIINV%2FTRANS1_0.TXT)
- [Safe Software: VOIV (VoxelGeo OpenInventor) writer](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/voiv/voiv.htm)
- [How to write an IRIS Inventor file translator, release 1.0, by Silicon Graphics](https://paulbourke.net/dataformats/inventor/)
- [Coin's list of headers](https://github.com/coin3d/coin/blob/4aed145f7c3b1b5d1b39fb625695b53e3dfa9720/src/misc/SoDB.cpp)
- [Coin's reader for nodes](https://github.com/coin3d/coin/blob/4aed145f7c3b1b5d1b39fb625695b53e3dfa9720/src/misc/SoBase.cpp)
- [its helper](https://github.com/coin3d/coin/blob/4aed145f7c3b1b5d1b39fb625695b53e3dfa9720/src/misc/SoBaseP.cpp)
- [Coin's reader for fields](https://github.com/coin3d/coin/blob/4aed145f7c3b1b5d1b39fb625695b53e3dfa9720/src/fields/SoFieldData.cpp)
- [single fields](https://github.com/coin3d/coin/blob/4aed145f7c3b1b5d1b39fb625695b53e3dfa9720/src/fields/SoField.cpp)
- [lists](https://github.com/coin3d/coin/blob/4aed145f7c3b1b5d1b39fb625695b53e3dfa9720/src/fields/SoMField.cpp)
- [Coin's reader for numbers and strings](https://github.com/coin3d/coin/blob/4aed145f7c3b1b5d1b39fb625695b53e3dfa9720/src/io/SoInput.cpp)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
