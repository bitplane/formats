---
id: xerox-doodle-brush
name: "Xerox Doodle brush"
also_known_as: []
kinds: ["raster"]
extensions: ["brush"]
mime_types: []
platforms: []
developers: ["Xerox"]
first_released: "1980"
date_basis: "sourced"
registry_ids:
  just_solve: "Xerox Doodle brush"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples", "original software"]
---

# Xerox Doodle brush

Xerox Doodle brush is a simple bi-level image format supported by [Pbmplus/Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm).

We suspect the format is associated with the only Xerox product we can find named Doodle: a paint program for the Xerox Dandelion computer (related to the Xerox Star). Doodle was written by Dan Silva (who later created [Deluxe Paint](../i/ilbm.md)) and Bill Bowman around 1980.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| netpbm brushtopbm | reads; no writing |
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed; not tested by its author |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [netpbm: `brushtopbm.c`](https://sourceforge.net/p/netpbm/code/HEAD/tree/trunk/converter/pbm/brushtopbm.c), source code

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for "ViewPoint", "Xerox Star", "Dandelion", "Interlisp" and "Medley", for programs only. A disk set of ViewPoint 2.0 is there, but it is other software.

## Related formats

- [ILBM](../i/ilbm.md): from Deluxe Paint, by one of the authors of Doodle

## Technical specification

High byte first. The header has 16 bytes: `01 00`, the width, the height, and ten bytes that the author of the netpbm reader could not explain. The length of the header is a guess, too. The pixels follow, one bit each, and each line is filled up to 16 bits. A set bit is white.

What the ArchiveTeam wiki says:

### Format

Files apparently have a 16-byte header, beginning with `0x01 0x00`.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Xerox_Doodle_brush>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Xerox_Doodle_brush), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [netpbm: `brushtopbm.c`](https://sourceforge.net/p/netpbm/code/HEAD/tree/trunk/converter/pbm/brushtopbm.c)
