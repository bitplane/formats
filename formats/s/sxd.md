---
id: sxd
name: "SXD"
also_known_as: []
kinds: ["vector"]
extensions: ["sxd", "std"]
mime_types: ["application/vnd.sun.xml.draw", "application/vnd.sun.xml.draw.template"]
platforms: []
developers: ["Sun Microsystems"]
first_released: "<=2002"
date_basis: "sourced limit: OpenOffice.org 1.0"
registry_ids:
  just_solve: "SXD"
  pronom: ["fmt/127"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["specification", "samples"]
---

# SXD

SXD (OpenOffice Draw, StarOffice Draw) is a vector graphics format associated with some versions of the StarOffice and OpenOffice.org office suites. It is a member of the [OpenOffice.org XML](https://fileformats.archiveteam.org/wiki/OpenOffice.org_XML) family of formats. Refer to [OpenOffice.org XML](https://fileformats.archiveteam.org/wiki/OpenOffice.org_XML) for more information.

## How to recognise it

A ZIP file. Its first entry is `mimetype`, with the text `application/vnd.sun.xml.draw`.

## Versions and variants

| Extension | What it holds |
|---|---|
| `.sxd` | a drawing |
| `.std` | a template |

PRONOM has one entry, version 1.0: [fmt/127](https://pronom.nationalarchives.gov.uk/fmt/127).

## What opens it

| Program | What it does |
|---|---|
| LibreOffice | decodes the picture |

This comes from an independent secondary source. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Scribus](../s/scribus.md)

## Documentation

- [OpenOffice.org XML](https://en.wikipedia.org/wiki/OpenOffice.org_XML)

## Samples

None recorded yet.

## Original software

- [StarOffice 6 for Windows](https://archive.org/details/office60cd) (2002) by Sun at the Internet Archive

## Related formats

None recorded yet.

## Technical specification

XML files in a ZIP file. `META-INF/manifest.xml` lists the others.

What the ArchiveTeam wiki says:

### Disambiguation

StarOffice Draw is also called StarDraw, but this is not to be confused with the unrelated software from Stardraw.com (see [StarDraw](https://en.wikipedia.org/wiki/StarDraw)).

## Open questions and notes

- A template has the ending `.std`, and its `mimetype` says `application/vnd.sun.xml.draw.template` (TrID, from 3 files)

## Sources

- Date: <https://en.wikipedia.org/wiki/OpenOffice.org>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/SXD), CC0
- <https://en.wikipedia.org/wiki/OpenOffice.org_XML>
- <https://pronom.nationalarchives.gov.uk/fmt/127>
- [TrID: StarOffice Drawing Template](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/std-staroffice.trid.xml)
