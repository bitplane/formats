---
id: aircom-enterprise-map-data
name: "ENTERPRISE map data (Aircom)"
also_known_as: ["ASSET map data"]
kinds: ["raster", "vector"]
extensions: []
mime_types: []
platforms: []
developers: ["Aircom International"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "specification"]
---

# ENTERPRISE map data (Aircom)

Map data for ENTERPRISE, Aircom's software for planning mobile phone networks. Each kind of data has its own folder. Ericsson and Nokia used variants of it in their own planning tools.

## How to recognise it

Every folder holds a text file `index.txt`. Folders with land use also need `menu.txt`.

## Versions and variants

- Ericsson ASSET data, defined by Aircom.
- Nokia NetAct data, defined by Aircom.

## What opens it

| Program | What it does |
|---|---|
| FME | reads and writes it |
| Altair WinProp (ProMan) | converts heights and clutter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FME: Aircom ENTERPRISE reader and writer](https://docs.safe.com/fme/2018.0/html/FME_Desktop_Documentation/FME_ReadersWriters/enterprise/enterprise.htm)
- [Altair: clutter formats](https://help.altair.com/Winprop/topics/winprop/user_guide/proman/introduction/proman_map_data_raster_data_clutter_conversion.htm)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PlaNet map data (MSI, Marconi)](../p/planet-radio-planning-map-data.md)

## Technical specification

No description of the bytes found. FME's notes give this:

- `index.txt` lists the files of the folder. Its columns depend on the kind of data. One folder holds one kind only.
- Height files are binary grids with one height for each map square.
- Clutter files are binary grids of key numbers. `menu.txt` gives the name for each number.
- Array files are binary grids of other values.
- Each vector, text, building or population file holds shapes that share one feature name.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [FME: Aircom ENTERPRISE reader and writer](https://docs.safe.com/fme/2018.0/html/FME_Desktop_Documentation/FME_ReadersWriters/enterprise/enterprise.htm)
- [Altair: clutter formats](https://help.altair.com/Winprop/topics/winprop/user_guide/proman/introduction/proman_map_data_raster_data_clutter_conversion.htm)
