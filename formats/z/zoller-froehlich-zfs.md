---
id: zoller-froehlich-zfs
name: "Zoller + Fröhlich scan (ZFS)"
also_known_as: ["ZFS", "Z+F LaserControl scan"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["zfs"]
mime_types: []
platforms: []
developers: ["Zoller + Fröhlich"]
first_released: "<=2012"
date_basis: "sourced limit: a table of laser scanners lists it for the Z+F Imager 5010, [AUTOCAD Magazin 3/2012](https://archive.org/details/manualzilla-id-6806935)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "original software", "specification", "date", "platform"]
---

# Zoller + Fröhlich scan (ZFS)

The scan files of Z+F LaserControl, the program for laser scanners by Zoller + Fröhlich. A file holds the points of one scan with their reflectance and a long list of numbered properties. The layout is not public as far as we found. This page puts together what makers of other programs say about it.

## How to recognise it

By the ending. No mark at the start of the file is given in the sources we opened.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| FME (Safe Software) | reads points, colours from the picture beside the file, and the properties |
| Cyclone 3DR (Leica Geosystems) | reads the points, only from files without compression |

No program with public source that reads these files was found.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Safe Software: Z+F LaserControl ZFS reader](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/zfs/zfs.htm)
- [Leica Geosystems: import into Cyclone 3DR](https://rcdocs.leica-geosystems.com/cyclone-3dr/2026.1/ImportC)
- [Z+F Laser Control: filtering and exporting your data](https://gmv.cast.uark.edu/scanning/zf-laser-control-filtering-and-exporting-your-data-2/), University of Arkansas: a guide. The menu entry "Batch Convert to ZFS" writes cleaned scans as new ZFS files

## Samples

None recorded yet.

## Original software

- [Z+F LaserControl](https://www.zofre.de/en/laser-scanners/laserscanning-software/z-f-lasercontrolr), the maker's page: the current program, in the editions Office and Scout, sold on request. No copy of an old version was found
- Earlier programs of the maker, from its [page of 2004](https://web.archive.org/web/20040707081453/http://www.zf-laser.com:80/body_e_z_f-software.html): Z+F Viewer, LFM Server, LFM Comparator and LFM Modeller. The page does not say which files they read

## Related formats

None known.

## Technical specification

The file is binary: a header, then the points. The points can be compressed.

The header is a list of properties. Each has a number that says what it means. The numbers have gaps, and there can be thousands of properties. A property can be text, a number or a pair of numbers (type `float2`), among others.

| Property | Meaning |
|---|---|
| 35 | encoding of the text properties: if it contains `UTF-8`, that; otherwise, or if it is missing, the encoding of the computer |
| 100 | smallest reflectance that the scanner can measure properly |
| 112 | largest such reflectance |

Other properties, whose numbers the source doesn't give, name a picture in the same folder with the colours of the points, a parent or child among other ZFS files, or the other parts of a divided scan. A file can also hold masks.

Files often have many points outside the range from property 100 to property 112. A reader has to leave them out by itself.

## Open questions and notes

- Safe Software writes that a list of the properties comes with FME in a file `zfs.ini`. It was not opened for this page.
- We searched the web and GitHub's list of projects for a reader with public source and found none.

## Sources

- [Safe Software: Z+F LaserControl ZFS reader](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/zfs/zfs.htm)
- [Leica Geosystems: import into Cyclone 3DR](https://rcdocs.leica-geosystems.com/cyclone-3dr/2026.1/ImportC)
- Date: [AUTOCAD Magazin 3/2012](https://archive.org/details/manualzilla-id-6806935), in German
- [Zoller + Fröhlich: Z+F LaserControl](https://www.zofre.de/en/laser-scanners/laserscanning-software/z-f-lasercontrolr)
- [University of Arkansas: filtering and exporting](https://gmv.cast.uark.edu/scanning/zf-laser-control-filtering-and-exporting-your-data-2/)
- Zoller + Fröhlich: [page of 2004](https://web.archive.org/web/20040707081453/http://www.zf-laser.com:80/body_e_z_f-software.html)
