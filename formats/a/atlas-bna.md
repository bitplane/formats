---
id: atlas-bna
name: "Atlas GIS boundary file"
also_known_as: ["Atlas Boundary File", "BNA"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["bna"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Strategic Mapping"]
first_released: "<=2003"
date_basis: "sourced limit: version 2.30 of 3D Object Converter, November 2003"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "date", "original software"]
---

# Atlas GIS boundary file

Outlines of areas, lines, ellipses and points for maps, as plain text. The format belongs to the mapping program Atlas GIS and was taken over by others.

## How to recognise it

Text without a signature. A record begins with two to four names in double quotes and a whole number, and after it come lines with two numbers each:

`"name","second name",6`

## Versions and variants

The records can be spread over several lines or stand on one line each. There can be 2, 3 or 4 names, though Surfer describes only two.

## What opens it

| Program | What it does |
|---|---|
| GDAL 3.0 (open source) | reads and writes it |
| Surfer (Windows, closed) | reads and writes it |
| 3D Object Converter (Windows, closed) | reads and writes it, by its history |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Atlas Boundary .BNA file description](https://surferhelp.goldensoftware.com/subsys/subsys_gsibna_hid_gsibna_filedesc.htm), Surfer's help
- [GDAL's page on the format](https://raw.githubusercontent.com/OSGeo/gdal/b2e5f04239ccc3a12c3114d7f3c86ce47ec4b742/gdal/ogr/ogrsf_frmts/bna/drv_bna.html), version 3.0.0
- [History of 3D Object Converter](http://3dconverter.synology.me/3doc/history-h.html)
- [Atlas MapMaker 4.5](https://archive.org/details/TNM_Atlas_MapMaker_Version_45_-_Strategic_Mapping_20170827_0069), a brochure by Strategic Mapping without a date: says that the program reads and writes boundary files, but does not name the ending

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for Atlas GIS, and the web too, without finding the program. The [tutorial for Atlas GIS for Windows](https://downloads.esri.com/support/whitepapers/other_/76278_AtlasTut-2.pdf) (copyright 1993 and 1994) is at Esri, which took the program over.

## Related formats

- [Golden Software Boundary](../g/golden-software-boundary.md): the boundary files of Surfer's own maker

## Technical specification

The number after the names gives the kind of object and the number of points:

| Number | Object |
|---|---|
| greater than 2 | area with so many points |
| 2 | ellipse: the centre, then the two radii. A circle if the second radius is 0 |
| 1 | point |
| less than -1 | line; without the sign it is the number of points |

Islands and lakes are put behind the outline of their area in the same list. After each of them the first point of the main outline is repeated.

The file says nothing about colours or line widths, and nothing about the coordinate system. GDAL notes that there is no formal description.

## Open questions and notes

GDAL's page mentions a set of files of this kind made from the US census of 1992, but not when they were made.

## Sources

- [Atlas Boundary .BNA file description](https://surferhelp.goldensoftware.com/subsys/subsys_gsibna_hid_gsibna_filedesc.htm)
- [GDAL's page on the format](https://raw.githubusercontent.com/OSGeo/gdal/b2e5f04239ccc3a12c3114d7f3c86ce47ec4b742/gdal/ogr/ogrsf_frmts/bna/drv_bna.html)
- [History of 3D Object Converter](http://3dconverter.synology.me/3doc/history-h.html)
