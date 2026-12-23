---
id: little-draw
name: "Little Draw"
also_known_as: []
kinds: ["raster"]
extensions: ["ldw"]
mime_types: []
platforms: ["DOS"]
developers: ["Shachar Greenberg", "Eyal Mush"]
first_released: "~1996"
date_basis: "sourced"
registry_ids:
  just_solve: "Little Draw"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["reverse engineering", "specification"]
---

# Little Draw

The picture file of Little Draw, a paint program for DOS by Shachar Greenberg and Eyal Mush.

## How to recognise it

LDW files start with ASCII "`LDRAW`", then 3 characters for the format version: "`96a`" for the only known version.

## Versions and variants

Only "96a" is known; the version is written in the file. A Simtel list dates the program's package 7 December 1996.

## What opens it

No reader other than the program's own was found. Its package includes a small viewer with source code.

## Documentation

- The "Programmers manual" section of `README.DOC` in the [program's package](http://cd.textfiles.com/simtel/stmsdos9709/disk1/DISC1/GRAPHICS/LDRAW10B.ZIP) describes the format, according to the ArchiveTeam wiki. It was not opened in this pass.

## Samples

- Example files are in the [program's package](http://cd.textfiles.com/simtel/stmsdos9709/disk1/DISC1/GRAPHICS/LDRAW10B.ZIP)

## Original software

- [Little Draw 1.0 beta](http://cd.textfiles.com/simtel/stmsdos9709/disk1/DISC1/GRAPHICS/LDRAW10B.ZIP) for DOS. It writes the format.

## Related formats

None known.

## Technical specification

Not written yet. A description by the authors exists; see Documentation.

## Open questions and notes

- a published layout exists, so this is a reader to write and not a puzzle
- Other work: PNGCrushCS open issue #933 (Legacy DOS/Windows/Amiga vector editors (KwikDraw, WinDraw, PWDraw, Professional Draw, Pro)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Little_Draw>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Little_Draw), CC0
- [Simtel index](http://cd.textfiles.com/simtel/stmsdos9709/disk1/DISC1/GRAPHICS/00_INDEX.TXT)
