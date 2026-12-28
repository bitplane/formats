---
id: shapegrabber-3pi
name: "ShapeGrabber 3PI points"
also_known_as: ["3PI"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["3pi"]
mime_types: []
platforms: ["Windows"]
developers: ["ShapeGrabber"]
first_released: "<=2008"
date_basis: "sourced limit: the maker's page of April 2008 names it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "original software"]
---

# ShapeGrabber 3PI points

Points measured by the laser scanners of ShapeGrabber, a company in Ottawa, as plain text. The scanners came with the program ShapeGrabber Central. The points are measured in profiles, one after the other, and each point carries its number within its profile.

## How to recognise it

By the ending and by lines with five numbers. No mark at the start is given in the sources we opened.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| SGCentral, short for ShapeGrabber Central (Windows) | the maker's own program |
| Cyclone 3DR (Leica Geosystems) | reads the points, with an option for files that come with a transformation |
| PolyTrans, NuGraf (Okino) | read and write the points |

Because the file is text, most programs for point clouds that let the user choose the columns should also be able to read it. This was not tested.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Leica Geosystems: import into Cyclone 3DR](https://rcdocs.leica-geosystems.com/cyclone-3dr/2026.1/ImportC): the five values
- [Okino: 3D points file import](https://okino.com/conv/imp_point_files.htm): names it the native format of ShapeGrabber's software
- [Okino: 3D points file export](https://okino.com/conv/exp_point_files.htm)
- [ShapeGrabber 3D Scanning Systems, user's manual](https://archive.org/details/manualzilla-id-5882580), October 2001: about the scanners SG-100 and SG-1000 and the program
- ShapeGrabber: [programs, 2008](https://web.archive.org/web/20080428174348/http://www.shapegrabber.com:80/sol-products-sg-software.shtml) and [SGCentral, 2016](https://web.archive.org/web/20161018154949/http://www.shapegrabber.com:80/product/software/sgcentral-software/). Both name `.3pi`

## Samples

None recorded yet.

## Original software

No copy was found. The program is ShapeGrabber Central for Windows 98 and 2000. It came on a CD with the scanner, according to the [manual of 2001](https://archive.org/details/manualzilla-id-5882580). Its later name is SGCentral; [version 7](https://web.archive.org/web/20130728062257/http://www.shapegrabber.com:80/News%20Releases/Software-Version-7_4-04-13.shtml) came out in April 2013.

## Related formats

None known.

## Technical specification

Text. Each point has five values:

| Value | Meaning |
|---|---|
| x, y, z | position |
| i | strength of the light that came back: low for dark, high for bright surfaces. Usual values are 1200 to 14000. |
| n | number of the point within its profile. Cyclone 3DR ignores it. |

What stands between the values, whether the numbering starts at 0 or 1, the unit of the positions, and how a transformation is written in the files that have one, is not said.

## Open questions and notes

- Both sources describe programs that read the format. ShapeGrabber names `.3pi` as a format of SGCentral, but a description by the firm was not found. The manual of 2001 doesn't speak of the file.
- Since n counts within a profile, a new profile should begin where n becomes smaller. That is our conclusion; no source says it.

## Sources

- Date, as a limit: [ShapeGrabber's page about its programs](https://web.archive.org/web/20080428174348/http://www.shapegrabber.com:80/sol-products-sg-software.shtml), archived in April 2008
- [Leica Geosystems: import into Cyclone 3DR](https://rcdocs.leica-geosystems.com/cyclone-3dr/2026.1/ImportC)
- [Okino: 3D points file import](https://okino.com/conv/imp_point_files.htm)
- [Okino: 3D points file export](https://okino.com/conv/exp_point_files.htm)
- [ShapeGrabber user's manual](https://archive.org/details/manualzilla-id-5882580)
- ShapeGrabber: [SGCentral](https://web.archive.org/web/20161018154949/http://www.shapegrabber.com:80/product/software/sgcentral-software/), 2016, and [version 7](https://web.archive.org/web/20130728062257/http://www.shapegrabber.com:80/News%20Releases/Software-Version-7_4-04-13.shtml), 2013
