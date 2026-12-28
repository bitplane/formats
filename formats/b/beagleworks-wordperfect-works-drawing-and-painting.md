---
id: beagleworks-wordperfect-works-drawing-and-painting
name: "BeagleWorks / WordPerfect Works drawing and painting"
also_known_as: []
kinds: ["raster", "vector"]
extensions: []
mime_types: []
platforms: ["Classic Mac OS"]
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
needs: ["versions", "samples"]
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

- [WordPerfect Works 1.0, German](https://archive.org/details/WordPerfectWorks1.0German), November 1992, for Classic Mac OS
- [WordPerfect Works 2.0](https://archive.org/details/word-perfect-works-2.0-2.0-1994-08-english-3.5-1.44-mb), August 1994
- [Arkose Works 3.0](https://archive.org/details/arkose-works-3.0-1997-07-english-cd), July 1997, the later form of the program

None of them was opened for this page.

## Related formats

None recorded yet.

## Technical specification

From libmwaw's source, for paintings. The file has a header of 120 bytes or more, then settings, a colour map and the rows. Each row starts with its length and is packed with PackBits. The colour map has 3 values of 2 bytes for each colour.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: Beagle Bros](https://en.wikipedia.org/wiki/Beagle_Bros)
- [libmwaw: `BeagleWksBMParser.cxx`](https://sourceforge.net/p/libmwaw/libmwaw/ci/master/tree/src/lib/BeagleWksBMParser.cxx)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `BeagleWorks Painting document`
