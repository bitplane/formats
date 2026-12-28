---
id: surething-cd-labeler
name: "SureThing CD Labeler document"
also_known_as: ["STD"]
kinds: ["vector"]
extensions: ["std"]
mime_types: []
platforms: ["Windows"]
developers: ["MicroVision Development"]
first_released: "<=1999"
date_basis: "sourced limit: a disc of 1999 with the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "reverse engineering"]
---

# SureThing CD Labeler document

Labels for CDs and inserts for their cases, made with SureThing CD Labeler for Windows.

## How to recognise it

Starts with the bytes `4D 56 00 FF 0C 00 12 00`. The first four are shared with version 1 of [3M Printscape](../0-9/3m-printscape.md).

## Versions and variants

SureThing also wrote version 1 of 3M Printscape. Its files have the same ending and the same four bytes at the start, so the formats are probably close. No file of one was compared with a file of the other.

## What opens it

| Program | What it does |
|---|---|
| SureThing CD Labeler (Windows) | the program itself |

The program was not run for this page.

## Documentation

No description was found.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/std.trid.xml), made from 35 files

## Samples

None recorded yet.

## Original software

- [SureThing CD Labeler](https://archive.org/details/tucows_219403_SureThing_CD_Labeler) (2003) for Windows. The package was not unpacked for this page.
- [SureThing CD Labeler Starter Edition](https://archive.org/details/Sure_Thing_CD_Labeler_Starter_Edition_MicroVision_Development_1999) (1999) by MicroVision Development, a disc with the program and its guide as a PDF, but no labels. It was not opened for this page.

## Related formats

- [3M Printscape document](../0-9/3m-printscape.md)

## Technical specification

Only the eight bytes at the start are known. The bytes after the start aren't described anywhere that was found.

## Open questions and notes

- Compare a label with a card of 3M Printscape 1

## Sources

- Date: [SureThing CD Labeler Starter Edition](https://archive.org/details/Sure_Thing_CD_Labeler_Starter_Edition_MicroVision_Development_1999)
- [SureThing CD Labeler](https://archive.org/details/tucows_219403_SureThing_CD_Labeler)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/std.trid.xml)
