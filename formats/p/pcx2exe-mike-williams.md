---
id: pcx2exe-mike-williams
name: "PCX2EXE (Mike Williams)"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["DOS"]
developers: ["Mike Williams"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "PCX2EXE (Mike Williams)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "samples", "reverse engineering"]
---

# PCX2EXE (Mike Williams)

PCX2EXE is a DOS utility that converts a [PCX](../p/pcx.md) image file to an [EXE](https://fileformats.archiveteam.org/wiki/MS-DOS_EXE) file that, when executed, displays the image. It was developed by Mike Williams.

Its successor, TICO (The Image Compiler), is a graphics application that includes a version of PCX2EXE as a component.

## How to recognise it

The file begins with one of several ready-made viewers. TrID has definitions for versions 1.12 and 1.44; both look for the texts `BLSTUB0` and `65LCK4`.

## Versions and variants

| Version | Date | Source |
|---|---|---|
| 1.12 | not found | ArchiveTeam wiki, TrID |
| 1.44 | 1994 | [archive.org](https://archive.org/details/PCX2EX14_ZIP), TrID |
| 1.45 | not found; part of TICO 1.03 | ArchiveTeam wiki |

## What opens it

The file is a DOS program and shows itself. No other reader was found.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [PCX2EXE v1.12(?)](http://cd.textfiles.com/psl/psl9311/DOS/GRAPHICS/PCX2EXE.ZIP)
- [PCX2EXE v1.44(?)](http://cd.textfiles.com/megarom4/GRAPHICS/APPS/PCX2EX14.ZIP)
- [TICO v1.03](http://cd.textfiles.com/pslmonthly25/dos/graphics/tico103.zip) - Includes PCX2EXE v1.45

## Documentation

- [DP Tool Club, February 1994](https://archive.org/details/dp-tool-nouvelles-dascq-fevrier-1994): a short note in French on version 1.4 by Mike Williams. It takes PCX files from 640 x 350 to 800 x 600 in 16 colours, and 256 colours for MCGA

The manual in the package was not opened for this page.

## Samples

None recorded yet.

## Original software

- [PCX2EXE 1.4](https://archive.org/details/PCX2EX14_ZIP) for DOS, with files of 1 February 1994. The package also has a manual (`PCX2EXE.DOC`), a history and tools to catch and scale screens

## Related formats

- [PCX](../p/pcx.md): what it converts from

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PCX2EXE_(Mike_Williams)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PCX2EXE_(Mike_Williams)), CC0
- <https://archive.org/details/PCX2EX14_ZIP>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (16bit DOS PCX2EXE (Mike Williams) Executable)
- [DP Tool Club, February 1994](https://archive.org/details/dp-tool-nouvelles-dascq-fevrier-1994)
