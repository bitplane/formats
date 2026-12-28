---
id: dug-polygon
name: "DUG polygon (DUPOLY)"
also_known_as: []
kinds: ["scientific or geospatial", "3D model or scene"]
extensions: ["dupoly"]
mime_types: []
platforms: []
developers: ["DownUnder GeoSolutions (DUG)"]
first_released: "<=2014"
date_basis: "sourced limit: version 6.0 of 3D Object Converter, November 2014"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "documentation", "original software", "date"]
---

# DUG polygon (DUPOLY)

Polygons picked by hand in DUG Insight, a program for looking at seismic surveys. They can lie on the map or in a section through the ground.

## How to recognise it

By the ending. No signature was found.

## Versions and variants

| Ending | 3D Object Converter | What it takes | First named there |
|---|---|---|---|
| `.dupoly` | loads and saves | shapes, materials | 6.0, November 2014 |

## What opens it

| Program | What it does |
|---|---|
| DUG Insight (closed) | the program itself, reads and writes it |
| 3D Object Converter (Windows, closed) | reads and writes it, by its list |

## Documentation

Only the use of the format is described, not its bytes:

- [Exporting a Polygon](https://help.dugeo.com/online-manual/user-manual/articles/polygons/438755-exporting-a-polygon.html), manual of DUG Insight
- [Importing Polygons](https://help.dugeo.com/online-manual/user-manual/articles/polygons/438756-importing-polygons.html)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) and [its history](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

None recorded yet.

## Original software

No copy was found. The items of the Internet Archive were searched by title and maker. The maker's site gave only errors.

## Related formats

None known.

## Technical specification

By the manual polygons are imported from text files, and `.dupoly` is one of the forms. It is the only one of them that takes polygons from a section as well as from the map.

## Open questions and notes

The name was searched for by itself on archive.org, the repositories of GitHub and the web on 28 December 2026; what was found is linked above.

## Sources

- [Exporting a Polygon](https://help.dugeo.com/online-manual/user-manual/articles/polygons/438755-exporting-a-polygon.html)
- [Importing Polygons](https://help.dugeo.com/online-manual/user-manual/articles/polygons/438756-importing-polygons.html)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)
