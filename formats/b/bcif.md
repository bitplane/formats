---
id: bcif
name: "BCIF"
also_known_as: []
kinds: ["raster"]
extensions: ["bcif"]
mime_types: []
platforms: []
developers: ["Stefano Brocchi"]
first_released: "~2010"
date_basis: "estimate, with a sourced limit of <=2010"
registry_ids:
  just_solve: "BCIF"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "specification", "samples"]
---

# BCIF

BCIF is a raster graphics format associated with the reference software for the BCIF image compression algorithm. It was developed by Stefano Brocchi.

See also [PCIF](../p/pcif.md).

It packs pictures without loss and only takes pictures with 24-bit colour.

## How to recognise it

The file starts with the letters `BCIF`, in the 7 files TrID used. The extension is `.bcif`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| the author's own Java and C++ programs (GPL) | decodes the picture: source released with the format; the site is archived and the live one needs JavaScript |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The BCIF image compression algorithm](https://web.archive.org/web/2010/http://www.researchandtechnology.net/bcif/), archived site with manual and source code

## Samples

None recorded yet.

## Original software

- BCIF 1.0 beta, a program with a window (Java) and one for the command line (Windows), both from the [archived site](https://web.archive.org/web/2010/http://www.researchandtechnology.net/bcif/); they read and write the format

## Related formats

- [PCIF](../p/pcif.md): the older method that BCIF comes from

## Technical specification

Not written yet.

## Open questions and notes

- The Java source is public (GPL), so the layout can be read from it. That was not done here.

## Sources

- Date: [archived BCIF site](https://web.archive.org/web/2010/http://www.researchandtechnology.net/bcif/) (18 December 2010, version 1.0 beta)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BCIF), CC0
- <https://web.archive.org/web/2010/http://www.researchandtechnology.net/bcif/>
