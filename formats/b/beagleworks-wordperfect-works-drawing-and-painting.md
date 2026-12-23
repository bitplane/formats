---
id: beagleworks-wordperfect-works-drawing-and-painting
name: "BeagleWorks / WordPerfect Works drawing and painting"
also_known_as: []
kinds: ["raster and vector"]
extensions: []
mime_types: []
platforms: ["Mac"]
developers: ["Beagle Bros"]
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["beagleWorksImage"]
opened_by: "open tool"
status: researched
needs: ["versions", "samples", "original software"]
---

# BeagleWorks / WordPerfect Works drawing and painting

Pictures from BeagleWorks, later WordPerfect Works, a Macintosh program by Beagle Bros that does several office jobs in one. It was licensed to WordPerfect in 1992 and renamed.

## How to recognise it

A painting has the Macintosh type `BWpt` and the creator `BWks`. The painting's file starts with the same letters: `BWksBWptBWpt`, in the 2 files TrID used.

## Versions and variants

Painting and drawing are two kinds of file. Versions were not found.

## What opens it

| Program | What it does |
|---|---|
| libmwaw (LibreOffice) | decodes the picture: the painting parser unpacks rows and the colour map; a second parser reads the drawings |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [libmwaw: `BeagleWksBMParser.cxx`](https://sourceforge.net/p/libmwaw/libmwaw/ci/master/tree/src/lib/BeagleWksBMParser.cxx), the reader for paintings

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From libmwaw's source, for paintings. The file has a header of 120 bytes or more, then settings, a colour map and the rows. Each row starts with its length and is packed with PackBits. The colour map has 3 values of 2 bytes for each colour.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: Beagle Bros](https://en.wikipedia.org/wiki/Beagle_Bros)
- <https://sources.debian.org/src/libmwaw/0.3.22-1/src/lib/BeagleWksBMParser.cxx/>
- [libmwaw: `BeagleWksBMParser.cxx`](https://sourceforge.net/p/libmwaw/libmwaw/ci/master/tree/src/lib/BeagleWksBMParser.cxx)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `BeagleWorks Painting document`
