---
id: drawx-vector-graphics
name: "DRAWX Vector Graphics"
also_known_as: []
kinds: ["vector"]
extensions: ["vec"]
mime_types: []
platforms: []
developers: []
first_released: "1991"
date_basis: "sourced"
registry_ids:
  just_solve: "DRAWX Vector Graphics"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# DRAWX Vector Graphics

A vector graphics format for use with a program called DRAWX.

## How to recognise it

The first byte is probably "P" while the byte fifth from last is probably "X".

## Versions and variants

No versions are known.

## What opens it

| Program | What it does |
|---|---|
| [Farbfeld Utilities](https://fileformats.archiveteam.org/wiki/Farbfeld_Utilities) | listed by the ArchiveTeam wiki |
| DRAWX | original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

- [DRAWX](http://zzo38computer.org/prog/drawx.zip) (address from the ArchiveTeam wiki, not opened)

## Related formats

None recorded yet.

## Technical specification

What the ArchiveTeam wiki says:

### Description

Consists of a number of five-byte records, each consisting of the command code (a single ASCII character), followed by two small-endian 16-bit numbers (the X and Y coordinates). The commands are:
- P: Set the current position to the specified position.
- L: Draw a straight line segment from the previous current position to the specified position, and then set the new current position to the specified position.
- X: End of file. X and Y coordinates are ignored.

The drawing area has the top-left corner at (0,0) and the bottom right corner at (1000,1000); these numbers are then scaled to fit into the drawing rectangle.

(Note: This description is not an "official" description of the file format, although it works with the known files.)

## Open questions and notes

Looked for on archive.org and GitHub; nothing more was found.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/DRAWX_Vector_Graphics>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DRAWX_Vector_Graphics), CC0
