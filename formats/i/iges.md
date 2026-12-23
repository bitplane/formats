---
id: iges
name: "IGES"
also_known_as: []
kinds: ["vector"]
extensions: ["igs", "iges"]
mime_types: []
platforms: []
developers: ["National Bureau of Standards"]
first_released: "1980"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# IGES

IGES is a standard for passing drawings and 3D models between CAD programs. It was first published by the US National Bureau of Standards in March 1980. STEP later took its place.

## How to recognise it

A text file with lines of 80 characters. The letter in column 73 is `S` on the first lines.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.0 | March 1980 | | [Wikipedia: IGES](https://en.wikipedia.org/wiki/IGES) |
| 5.3 | 1996 | the last one | [Wikipedia: IGES](https://en.wikipedia.org/wiki/IGES) |

## What opens it

| Program | What it does |
|---|---|
| Open CASCADE | reads and writes |
| FreeCAD | uses Open CASCADE |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Open CASCADE: IGES](https://dev.opencascade.org/doc/overview/html/occt_user_guides__iges.html)
- [Wikipedia](https://en.wikipedia.org/wiki/IGES)

## Samples

None recorded yet.

## Original software

- [Open CASCADE](https://dev.opencascade.org/), open source; writes the format

## Related formats

None recorded yet.

## Technical specification

From Wikipedia: five sections, marked with the letters `S`, `G`, `D`, `P` and `T` in column 73. Every part of the drawing has two lines in section `D` and its numbers in section `P`.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/IGES>
- <https://dev.opencascade.org/doc/overview/html/occt_user_guides__iges.html>
- [Wikipedia: IGES](https://en.wikipedia.org/wiki/IGES)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Initial Graphics Exchange Specification (IGES) data)
