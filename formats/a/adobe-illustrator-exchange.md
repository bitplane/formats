---
id: adobe-illustrator-exchange
name: "Adobe Illustrator Exchange"
also_known_as: []
kinds: ["raster and vector"]
extensions: ["aix"]
mime_types: []
platforms: []
developers: []
first_released: "2020"
date_basis: "sourced"
registry_ids:
  just_solve: "Adobe Illustrator Exchange"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "samples", "reverse engineering"]
---

# Adobe Illustrator Exchange

ArcGIS from ESRI has an Adobe Creative Cloud add-on (source: <https://www.esri.com/en-us/arcgis/products/maps-for-adobecc/downloads)> which adds support for a ArcGIS map exchange. Added in 2020 with ArcGIS 2.5 (source: <https://www.esri.com/arcgis-blog/products/maps-for-adobecc/mapping/mapsforadobe-2-2/)>, the format adds some additional features beyond using [PDF](https://fileformats.archiveteam.org/wiki/PDF) for exchange. Once add-on is installed Adobe Illustrator and Photoshop can open the AIX format directly. (source: <https://doc.arcgis.com/en/maps-for-adobecc/latest/install/using-aix-files.htm)> (source: <https://pro.arcgis.com/en/pro-app/latest/help/sharing/overview/aix-export.htm)>

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| ArcGIS add-on for Adobe Creative Cloud (closed) | original program: starts "%AIX-1.7", structure close to PDF |

This comes from an independent secondary source. No files have been opened to test it.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

- ArcGIS Pro; Windows; full program, sold
- Exports: ArcGIS Pro exports the same map to other formats too, so comparison files should be easy to make (not checked in its export list)
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### File Information

AIX have a similar structure to [PDF](https://fileformats.archiveteam.org/wiki/PDF) and begin with the ascsii `%AIX-1.7`

## Open questions and notes

- files must come from ArcGIS Pro 2.6 or later to open properly
- Illustrator reads them only through the maker's add-on

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Adobe_Illustrator_Exchange>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Adobe_Illustrator_Exchange), CC0
- <https://gis.mono.ca.gov/webgis/help/en/maps-for-adobecc/11.2/install/using-aix-files.htm>
