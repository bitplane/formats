---
id: ensite-dif
name: "EnSite DIF model (XML)"
also_known_as: []
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["xml"]
mime_types: []
platforms: []
developers: ["St. Jude Medical", "Abbott"]
first_released: "<=2011"
date_basis: "sourced limit: version 4.60 of 3D Object Converter, March 2011"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["original software", "date"]
---

# EnSite DIF model (XML)

A 3D model of a heart as an XML file, from EnSite, a system in hospitals that maps the heart during an examination. It is a product of Abbott. The letters `SJM` in the files fit St. Jude Medical, which made it before.

## How to recognise it

It is XML. The ending `.xml` proves nothing. Look for the elements `DIFHeader` and `DIFBody`. pyCEPS accepts only files whose `Version` in the header is `SJM_DIF_5.0`.

## Versions and variants

| Ending | 3D Object Converter | What it takes | First named there |
|---|---|---|---|
| `.xml` | loads and saves | shapes, materials | 4.60, March 2011 |

## What opens it

| Program | What it does |
|---|---|
| [pyCEPS](https://github.com/medunigraz/pyCEPS/blob/4c96cbe4bd7c48dcbe6297b1045e4305a3e85bf1/pyceps/fileio/precisionio.py) | reads the export of EnSite Precision; Python, GPL-3.0 |
| [ep_parse](https://github.com/Tshort76/ep_parse/blob/360d10b9983cc1b829b8b7d7b1ce961e6777e594/ep_parse/ensite/geometries.py) | reads the shapes; Python, MPL-2.0 |
| 3D Object Converter (Windows, closed) | reads and writes it, by its list |

## Documentation

No description by the maker was found. The two readers above show the elements.

- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) and [its history](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

- [ModelGroups.xml](https://github.com/Tshort76/ep_parse/blob/360d10b9983cc1b829b8b7d7b1ce961e6777e594/resources/example_cases/CASE001/ensite_velocity/ModelGroups.xml), 3.3 MB, an example of ep_parse

## Original software

Not found. EnSite Velocity and EnSite Precision are systems for hospitals. The titles on archive.org and the code on GitHub were searched for the name on 28 December 2026.

## Related formats

None known.

## Technical specification

From the source of pyCEPS and ep_parse. In `DIFBody` stands a list of `Volumes`, each `Volume` with a name. A volume has the lists `Vertices` (the points), `Polygons` (the numbers of three points for each triangle, counted from 1) and `Normals` (directions), written as lines of text, each list with its `number`. Further parts are `Labels`, and `ObjectMap` with a turn, a shift and a scale.

By ep_parse the exported file is called `ModelGroups.xml` when it has two volumes and `DxLandmarkGeo.xml` when it has one.

## Open questions and notes

Loading came with version 4.60 and saving with 6.40 of 3D Object Converter. Messages of September 2015 in the mailing list of VTK talk about EnSite DIF files; the archive refuses automated readers and was not opened.

The name was searched for by itself on archive.org, the repositories of GitHub and the web on 28 December 2026; what was found is linked above.

## Sources

- [pyCEPS, precisionio.py](https://github.com/medunigraz/pyCEPS/blob/4c96cbe4bd7c48dcbe6297b1045e4305a3e85bf1/pyceps/fileio/precisionio.py) and [readme](https://github.com/medunigraz/pyCEPS/blob/4c96cbe4bd7c48dcbe6297b1045e4305a3e85bf1/README.md)
- ep_parse: [geometries.py](https://github.com/Tshort76/ep_parse/blob/360d10b9983cc1b829b8b7d7b1ce961e6777e594/ep_parse/ensite/geometries.py) and [core.py](https://github.com/Tshort76/ep_parse/blob/360d10b9983cc1b829b8b7d7b1ce961e6777e594/ep_parse/ensite/core.py)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)
