---
id: diddlebug-sketch
name: "DiddleBug sketch"
also_known_as: []
kinds: ["raster"]
extensions: ["pdb"]
mime_types: []
platforms: ["Palm OS"]
developers: []
first_released: "1999"
date_basis: "sourced"
registry_ids:
  just_solve: "DiddleBug sketch"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions", "specification", "samples"]
---

# DiddleBug sketch

DiddleBug is a drawing and sticky-note application for Palm handheld computers. DiddleBug sketch refers to the images created with it, and to its associated [Palm OS Database](https://fileformats.archiveteam.org/wiki/Palm_OS_Database) file, usually named DiddleBugDB.pdb. The images are bi-level, 160×160, compressed.

DiddleBug is based on [Diddle](../d/diddle-sketch.md), which is based on Doodle <http://elf.org/doodle/>.

## How to recognise it

The ASCII string "`DIDB`" appears at offset 64.

The string "`Data`" probably appears at offset 60, though this has not been confirmed.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| netpbm ddbugtopbm | decodes the picture: every sketch in the Palm database |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): ddbugtopbm ([documentation](http://netpbm.sourceforge.net/doc/ddbugtopbm.html))
- [DiddleBug](http://diddlebug.sourceforge.net/)
- <http://www.palmopensource.com/software/> → [diddlebug-2.15.zip](http://www.palmopensource.com/software/diddlebug-2.15.zip), [diddlebug-source-2.15.tar.gz](http://www.palmopensource.com/software/diddlebug-source-2.15.tar.gz)

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Diddle sketch](../d/diddle-sketch.md)

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/DiddleBug_sketch>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DiddleBug_sketch), CC0
- `sources/p3/netpbm/ddbugtopbm.html` (survey file; public link needed)
