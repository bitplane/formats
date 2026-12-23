---
id: diddle-sketch
name: "Diddle sketch"
also_known_as: []
kinds: ["raster"]
extensions: ["pdb"]
mime_types: []
platforms: ["Palm OS"]
developers: []
first_released: "1999"
date_basis: "sourced"
registry_ids:
  just_solve: "Diddle sketch"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Diddle sketch

Diddle is a drawing application for Palm handheld computers. Diddle sketch refers to the images created with it, and to its associated [Palm OS Database](https://fileformats.archiveteam.org/wiki/Palm_OS_Database) files, usually named DiddleDB.pdb and DiddleIDB.pdb. Images are bi-level, 160×160, uncompressed.

Diddle is based on a program named Doodle <http://elf.org/doodle/>.

## How to recognise it

The ASCII string "`DIDL`" appears at offset 64.

## Versions and variants

| File | Contents | Source |
|---|---|---|
| `DiddleDB.pdb` | unnamed scratch sketches | Netpbm |
| `DiddleIDB.pdb` | saved sketches with names | Netpbm |

[DiddleBug sketch](../d/diddlebug-sketch.md) is a later program with its own packed format.

## What opens it

| Program | What it does |
|---|---|
| Netpbm ddbugtopbm | decodes the picture: every sketch in the database, written as PBM files; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ddbugtopbm manual](https://netpbm.sourceforge.net/doc/ddbugtopbm.html)
- [ddbugtopbm source](https://sourceforge.net/p/netpbm/code/HEAD/tree/trunk/converter/pbm/ddbugtopbm.c)

## Samples

None recorded yet.

## Original software

- [diddle-1.23.tar.gz](http://www.palmopensource.com/software/diddle-1.23.tar.gz), from [palmopensource.com](http://www.palmopensource.com/software/) (links from the ArchiveTeam wiki, not opened)

## Related formats

- [DiddleBug sketch](../d/diddlebug-sketch.md): based on Diddle, but packed
- [Doodle (Atari)](../d/doodle-atari.md) and [Doodle! (C64)](../d/doodle-c64.md) are unrelated; Diddle grew out of [Doodle for PalmOS](https://elf.org/doodle/)

## Technical specification

A Palm database: a header, a list of record positions, then the records. Each sketch starts with 3,200 bytes of plain 1-bit pixels, 160 by 160, followed by its name if it has one.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Diddle_sketch>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Diddle_sketch), CC0
- <https://netpbm.sourceforge.net/doc/ddbugtopbm.html>
- [ddbugtopbm source](https://sourceforge.net/p/netpbm/code/HEAD/tree/trunk/converter/pbm/ddbugtopbm.c)
