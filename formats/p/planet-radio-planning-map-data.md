---
id: planet-radio-planning-map-data
name: "PlaNet map data (MSI, Marconi)"
also_known_as: ["MSI Planet", "Marconi PlaNet"]
kinds: ["raster", "vector"]
extensions: []
mime_types: []
platforms: []
developers: ["MSI", "Marconi"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only; open tool"
status: researched
needs: ["date", "samples", "specification"]
---

# PlaNet map data (MSI, Marconi)

Map data for PlaNet, a program that plans mobile phone networks. A project has folders with ground heights, land use ("clutter"), lines and calculated coverage. Other planning programs use the same files for land use and heights.

## How to recognise it

The height and clutter files have no header and no fixed ending. An index file beside them lists the files and their positions. A project definition file in the main folder names the folders.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| FME | reads all six kinds of data, writes heights, clutter and lines |
| Altair WinProp (ProMan) | converts heights and clutter |
| GDAL, QGIS | read a height or clutter file if the user writes an ESRI header for it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FME: Marconi PlaNet reader and writer](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/planet/planet.htm)
- [FME: quick facts](https://docs.safe.com/fme/2018.0/html/FME_Desktop_Documentation/FME_ReadersWriters/planet/quick_facts_planet.htm)
- [QGIS mailing list: a reader opens clutter files](https://lists.osgeo.org/pipermail/qgis-user/2023-September/053373.html), September 2023
- [Altair: clutter formats](https://help.altair.com/Winprop/topics/winprop/user_guide/proman/introduction/proman_map_data_raster_data_clutter_conversion.htm)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [ENTERPRISE map data (Aircom)](../a/aircom-enterprise-map-data.md): data of a rival program

## Technical specification

No full description found. This is known:

| Data | Values | Header |
|---|---|---|
| Height | 2 bytes, signed; -32767 means no value | none, index file |
| Clutter | 1 or 2 bytes; 255 means no value | none, index file |
| CDMA | 1, 2 or 4 bytes, or text | in the file |
| Coverage array | 2 or 4 bytes | in the file |
| Lines and areas | 4-byte binary (`.bin`) or text | none, index file |
| Validation | text | in the file |

The header of the CDMA and coverage files gives the size in easting and northing, among other things. The clutter numbers stand for names of land types.

On the QGIS list the files of New Zealand are described as tiles of 4000 × 4000 cells of 25 m. A helper read them as signed 16-bit numbers, high byte first. The number type was a guess, but the values made sense.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [FME: Marconi PlaNet reader and writer](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/planet/planet.htm)
- [FME: quick facts](https://docs.safe.com/fme/2018.0/html/FME_Desktop_Documentation/FME_ReadersWriters/planet/quick_facts_planet.htm)
- [QGIS mailing list: a reader opens clutter files](https://lists.osgeo.org/pipermail/qgis-user/2023-September/053373.html)
- [Altair: clutter formats](https://help.altair.com/Winprop/topics/winprop/user_guide/proman/introduction/proman_map_data_raster_data_clutter_conversion.htm)
