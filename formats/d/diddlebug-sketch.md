---
id: diddlebug-sketch
name: "DiddleBug sketch"
also_known_as: []
kinds: ["raster"]
extensions: ["pdb"]
mime_types: []
platforms: ["Palm OS"]
developers: ["Mitch Blevins", "Peter Putzer"]
first_released: "1999"
date_basis: "sourced"
registry_ids:
  just_solve: "DiddleBug sketch"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# DiddleBug sketch

DiddleBug is a drawing and sticky-note application for Palm handheld computers. DiddleBug sketch refers to the images created with it, and to its associated [Palm OS Database](https://fileformats.archiveteam.org/wiki/Palm_OS_Database) file, usually named DiddleBugDB.pdb. The images are bi-level, 160×160, compressed.

DiddleBug is based on [Diddle](../d/diddle-sketch.md), which is based on Doodle <http://elf.org/doodle/>.

## How to recognise it

The ASCII string "`DIDB`" appears at offset 64.

The string "`Data`" probably appears at offset 60, though this has not been confirmed.

## Versions and variants

Netpbm's reader was tested with files from DiddleBug 2.50; its author expected later versions and 2.15 to work too.

## What opens it

| Program | What it does |
|---|---|
| Netpbm ddbugtopbm | decodes the picture: every sketch in the database, written as PBM files; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ddbugtopbm manual](https://netpbm.sourceforge.net/doc/ddbugtopbm.html)
- [ddbugtopbm source](https://sourceforge.net/p/netpbm/code/HEAD/tree/trunk/converter/pbm/ddbugtopbm.c), with the unpacking code from DiddleBug itself

## Samples

None recorded yet.

## Original software

- [DiddleBug](http://diddlebug.sourceforge.net/), open source (GPL); writes the format

## Related formats

- [Diddle sketch](../d/diddle-sketch.md)

## Technical specification

A Palm database with one record per sketch. The picture is 160 by 160 pixels, 1 bit each, 1 for black. It is packed by bytes with one control byte at a time:

- top bit clear: a run of white bytes, length in the low 7 bits plus 1
- top bits `10`: a run of black bytes, length in the low 6 bits plus 1
- top bits `11`: that many bytes (low 6 bits plus 1) follow as they are

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/DiddleBug_sketch>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DiddleBug_sketch), CC0
- [ddbugtopbm source](https://sourceforge.net/p/netpbm/code/HEAD/tree/trunk/converter/pbm/ddbugtopbm.c)
- [DiddleBug home page](http://diddlebug.sourceforge.net/)
