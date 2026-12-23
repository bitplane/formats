---
id: 3d-construction-kit-graphics
name: "3D Construction Kit graphics"
also_known_as: ["Virtual Reality Studio", "3D Virtual Studio"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["run", "3bs"]
mime_types: []
platforms: ["DOS", "Amiga", "Atari ST", "Commodore 64", "Acorn Archimedes", "Amstrad CPC", "ZX Spectrum"]
developers: ["Incentive Software", "Domark"]
first_released: "1991"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["threeDCK"]
opened_by: "nothing found"
status: researched
needs: ["specification", "reverse engineering"]
---

# 3D Construction Kit graphics

Files from 3D Construction Kit, a program made by Incentive Software and published by Domark in 1991 for building 3D worlds that can be explored, using Incentive's Freescape system. The `.run` file is a finished world that a separate runner program plays. The survey lists it for the picture the runner shows; the file itself holds a 3D scene, not a bitmap.

## How to recognise it

Signatures from TrID's definitions:

| Extension | What it is | Begins with |
|---|---|---|
| `run` | finished world | `A 3D Environment created` |
| `3wd` | world data | `CP` |
| `obj` | object | `OBJT` |
| `3bd` | brushes | `3D Construction Kit Syst` |
| `3fd` | font | `RECOMPILED CREATION FONT` |
| `3sd` | shape data, version 2 | `Standard CREATION Shape ` |
| `3ad` | area, version 2 | `An AREA file created wit` |
| `3od` | object, version 2 | `An OBJECT file created w` |
| `kwd` | world data, version 2, Amiga | `Amiga Format 3D Kit 2 Da` |

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 3D Construction Kit | May 1991 | First release, for Amstrad CPC, ZX Spectrum and Acorn Archimedes; other computers followed | [Wikipedia](https://en.wikipedia.org/wiki/3D_Construction_Kit) |
| 3D Construction Kit II | 1992 | Amiga, Atari ST and DOS only; its files have their own signatures | [Wikipedia](https://en.wikipedia.org/wiki/3D_Construction_Kit), [TrID](https://mark0.net/soft-trid-e.html) |

## What opens it

| Program | What it does |
|---|---|
| RUNVGA.EXE (DOS) | the kit's own runner; dexvert runs it and takes a screenshot |
| ScummVM Freescape engine (open source) | partial: its game list names the kit's `THEMAZE.DAT` with the border file `THEMAZE.BDR`, and `DESMAZE.RUN` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://en.wikipedia.org/wiki/3D_Construction_Kit>

## Samples

- [dexvert samples: threeDCK](https://sembiance.com/fileFormatSamples/image/threeDCK/)

## Original software

- 3D Construction Kit (1991); Amiga, DOS; full program
- Where: 3D Construction Kit for Amiga and DOS on archive.org; the DOS viewer RUNVGA.EXE is in dexvert's repository
- Exports: screenshots only, by dexvert's script for the original viewer
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/3D_Construction_Kit>
- <https://raw.githubusercontent.com/scummvm/scummvm/master/engines/freescape/detection.cpp>
- [dexvert: `src/format/image/threeDCK.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/threeDCK.js)
- <https://archive.org/details/3DCK-Amiga-ES>
- [dexvert: `src/program/image`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/program/image)
- [TrID definitions](https://mark0.net/soft-trid-e.html) (`triddefs_xml`)
- [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/3D_Construction_Kit)
