---
id: pic-editor
name: "PIC Editor (Andrei Romanov)"
also_known_as: []
kinds: ["raster"]
extensions: ["pic"]
mime_types: []
platforms: ["DOS"]
developers: ["Andrei Romanov"]
first_released: "~1995"
date_basis: "sourced"
registry_ids:
  just_solve: "PIC Editor (Andrei Romanov)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["samples", "reverse engineering"]
---

# PIC Editor (Andrei Romanov)

PIC Editor is a raster graphics editor for DOS, described as a "tool for creating and managing sprite libraries." It was developed by Andrei Romanov, and distributed as shareware.

It has a native .PIC file format, containing one or more images.

## How to recognise it

PIC files made by v1.4 end with a 10 byte trailer, the last 8 bytes of which are ASCII "`pic v1.4`".

## Versions and variants

Only version 1.4 is known.

## What opens it

No open reader for the full picture was found.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [PIC Editor v1.4](http://cd.textfiles.com/simtel/stmsdos9709/disk1/DISC1/GRAPHICS/PIC14.ZIP) ([another copy](https://www.sac.sk/download/graph/pic14.zip))

## Documentation

- PIC.DOC, inside [pic14.zip](https://www.sac.sk/download/graph/pic14.zip), has a section called "The structure of a .pic file"

## Samples

None recorded yet.

## Original software

- PIC Editor 1.4; DOS; shareware
- Where: no copy found by title on archive.org
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

The layout is published in PIC.DOC, which was not opened here. Going by the wiki, a file holds one or more pictures and ends with a 10-byte trailer.

## Open questions and notes

- a published layout exists, so this is a reader to write and not a puzzle
- Other work: PNGCrushCS open issue #853 (PIC Editor sprite library (Andrei Romanov))

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PIC_Editor_(Andrei_Romanov)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PIC_Editor_(Andrei_Romanov)), CC0
