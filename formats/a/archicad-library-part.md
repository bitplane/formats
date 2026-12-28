---
id: archicad-library-part
name: "ArchiCAD library part"
also_known_as: ["GDL object", "GSM"]
kinds: ["vector", "3D model or scene"]
extensions: ["gsm"]
mime_types: []
platforms: ["Classic Mac OS", "macOS", "Windows"]
developers: ["Graphisoft"]
first_released: ""
date_basis: "unknown"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["archiCADLibraryObject"]
opened_by: "original software"
status: researched
needs: ["date"]
---

# ArchiCAD library part

Doors, furniture, trees and other objects for ArchiCAD, a program for designing buildings. The shape is not stored as such: a part is a small program in GDL, a language like BASIC, with parameters.

## How to recognise it

- Begins with `WW` (Windows, low byte first) or `MM` (Macintosh, high byte first), then the version as u16.
- The text `GSYM`, written backwards as `MYSG` in Windows files, is at 40.

## Versions and variants

| Version number in the file | What changed |
|---|---|
| 14, 15 | files of ArchiCAD 5 and its time; described below |
| 21, 22 | later files, with several sections `3DBN`; not worked out |

## What opens it

| Program | What it does |
|---|---|
| ArchiCAD | its own format |

## Documentation

- GDL itself is described in Graphisoft's GDL reference guide. The file is not.

## Samples

- 500 files on [DiscMaster](https://discmaster.textfiles.com/search?format=archiCADLibraryObject), some of them [projects](archicad-project.md)

## Original software

None recorded yet.

## Related formats

- [ArchiCAD project](archicad-project.md)

## Technical specification

Worked out from 35 different files of version 14 and 15, all from Windows. In all of them the sections fill the file to its last byte, though not always in the order of the list.

| Offset | Meaning |
|---|---|
| 0 | `WW` or `MM` |
| 2 | u16 version |
| 4 | name, 32 bytes |
| 36 | u32 number of sections, 1 less than are in the list |
| 40 | `GSYM`, u32 |
| 48 | list of sections, 16 bytes each: name, u32 offset, u32 length, u32 0. Names are backwards in Windows files |

| Section | Contents |
|---|---|
| `HEAD` | the head itself |
| `TYPE` | 272 bytes, not worked out |
| `PARD` | parameters |
| `3DSC` | GDL text that makes the 3D shape |
| `2DSC` | GDL text that makes the symbol in the plan |
| `2DDR` | a drawn symbol, with objects like those of a project |
| `PRSC` | GDL text for lists of parts and prices |
| `VLSC` | GDL text that names the allowed values of a parameter, such as `values "hh" "up","down"` |
| `CTXT` | a note by the author |
| `GIFF` | a small picture as GIF |

Texts start 14 bytes after the start of the section, after the name, `WW` and the length.

A parameter has 32 bytes: name, u32 24, u32 type, u32, then the value as f64. The names stay short: `A` and `B` are the size of the part. Type 2 is a length, 9 a number of a pen and 10 a number of a material, judging by the names of the parameters. Their descriptions, such as `Seat material`, follow as text.

A simple 3D text looks like this: `material d`, then `prism_ 9, 0.035, ...` with the points of an outline, then `addz` and `rotz` to move to the next piece. Texts use `if`, `for`, `goto`, `gosub` and `call`, which runs another part.

## Open questions and notes

- The sections of versions 21 and 22, and files from the Macintosh.
- To draw a part one has to run its text.

## Sources

- [DiscMaster](https://discmaster.textfiles.com/search?format=archiCADLibraryObject)
