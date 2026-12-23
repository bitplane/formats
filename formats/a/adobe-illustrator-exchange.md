---
id: adobe-illustrator-exchange
name: "Adobe Illustrator Exchange"
also_known_as: ["AIX"]
kinds: ["raster and vector"]
extensions: ["aix"]
mime_types: []
platforms: ["Windows"]
developers: ["Esri"]
first_released: "2020"
date_basis: "sourced"
registry_ids:
  just_solve: "Adobe Illustrator Exchange"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["versions", "specification", "samples", "reverse engineering"]
---

# Adobe Illustrator Exchange

A map export format from Esri, the maker of ArcGIS. It carries a map or layout from ArcGIS Pro into Adobe Illustrator with its layers in order, so that a designer can finish it there. In spite of the name it is not Adobe's format.

## How to recognise it

The file begins with `%AIX-` and a version, `%AIX-1.7` in the files the wiki saw. The extension is `.aix`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| AIX 1.7 | 2020 | Added with ArcGIS Pro 2.5 | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Adobe_Illustrator_Exchange) |

## What opens it

| Program | What it does |
|---|---|
| ArcGIS Maps for Adobe Creative Cloud (closed) | Esri's add-on, which lets Illustrator open the files; it needs an ArcGIS account |
| ArcGIS Pro and Map Viewer (closed) | write the files; they cannot read them back |

No open reader was found.

## Documentation

- [Esri: Use .aix files](https://doc.arcgis.com/en/maps-for-adobecc/latest/install/using-aix-files.htm)
- [Esri: Export to AIX](https://doc.esri.com/en/arcgis-pro/latest/help/sharing/overview/aix-export.html)

## Samples

None recorded yet.

## Original software

- ArcGIS Pro; Windows; full program, sold; writes AIX but does not read it back
- Exports: ArcGIS Pro exports the same map to other formats too, so comparison files should be easy to make (not checked in its export list)

## Related formats

- PDF: the structure is said to be close to it
- [Adobe Illustrator Artwork](../a/adobe-illustrator-artwork.md): what Illustrator saves the map as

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
- [Esri: Use .aix files](https://doc.arcgis.com/en/maps-for-adobecc/latest/install/using-aix-files.htm)
- [Esri: Export to AIX](https://doc.esri.com/en/arcgis-pro/latest/help/sharing/overview/aix-export.html)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Adobe Illustrator Exchange`, from 4 files
