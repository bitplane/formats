---
id: ilda-image-data-transfer-format
name: "ILDA image data transfer format"
also_known_as: ["ILDA", "IDTF"]
kinds: ["vector", "animation"]
extensions: ["ild", "ilda"]
mime_types: []
platforms: []
developers: ["International Laser Display Association"]
first_released: "<=1992"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# ILDA image data transfer format

Pictures and animations for laser shows. A file holds frames, and each frame is a list of points that a laser beam visits one after another, with a colour for each point. It was made by the International Laser Display Association so that shows can move from one laser system to another.

## How to recognise it

Begins with the letters `ILDA` (`49 4C 44 41`). The same four letters begin every section of the file. The usual extension is `.ild`.

## Versions and variants

Each section says which kind of data follows:

| Code | Data | Bytes for each entry |
|---|---|---|
| 0 | points in 3D, colour from a palette | 8 |
| 1 | points in 2D, colour from a palette | 6 |
| 2 | a palette | 3 |
| 4 | points in 3D with their own RGB colour | 10 |
| 5 | points in 2D with their own RGB colour | 8 |

Code 3 was proposed but never approved. Palettes came with revision 004 in June 1992. Codes 4 and 5 came in 2007. The release version read here is revision 011, of November 2014.

## What opens it

| Program | What it does |
|---|---|
| [ilda.rs](https://docs.rs/crate/ilda/0.0.6/source/README.md) (Rust library) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ILDA Image Data Transfer Format Specification, revision 011](https://www.ilda.com/resources/StandardsDocs/ILDA_IDTF14_rev011.pdf)
- [Paul Bourke: ILDA](https://paulbourke.net/dataformats/ilda/), a description from 2002 of the kinds 0 to 2

## Samples

None found yet.

## Original software

None found yet.

## Related formats

None known.

## Technical specification

All numbers have the high byte first. A file is a row of sections. Each has a header of 32 bytes and then its entries:

| Bytes (from 1) | Meaning |
|---|---|
| 1 to 4 | `ILDA` |
| 5 to 7 | reserved, 0 |
| 8 | code for the kind of data |
| 9 to 16 | name of the frame or palette |
| 17 to 24 | name of the company |
| 25 and 26 | number of entries; 0 ends the file |
| 27 and 28 | number of this frame, from 0 |
| 29 and 30 | number of frames in all; 0 for a palette |
| 31 | number of the projector |
| 32 | reserved, 0 |

A point has X, Y and (in 3D) Z as signed 16-bit numbers, then a status byte, then either a palette number or blue, green and red. In the status byte, bit 7 marks the last point and bit 6 means that the laser is off. The points are positions for the mirrors of a laser projector, not corners of lines still to be worked out.

## Open questions and notes

A file with palette colours often has no palette in it. The specification then suggests one of 64 colours, which it prints.

## Sources

- Date: the specification's copyright line begins in 1992, and its revision 004 is from June 1992
- [ILDA specification, revision 011](https://www.ilda.com/resources/StandardsDocs/ILDA_IDTF14_rev011.pdf)
- <https://paulbourke.net/dataformats/ilda/>
- [TrID definitions](https://mark0.net/soft-trid-e.html): `ILDA image data transfer format`
