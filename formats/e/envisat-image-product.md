---
id: envisat-image-product
name: "Envisat image product"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["n1"]
mime_types: []
platforms: []
developers: ["European Space Agency"]
first_released: "2002"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["specification", "samples"]
---

# Envisat image product

Data files of Envisat, a European satellite that watched the Earth from 2002 to 2012. Some hold pictures from its radar (ASAR) and its cameras (MERIS and AATSR).

## How to recognise it

Extension `.n1`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads all ASAR products from level 1 up, and some MERIS and AATSR products; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL: ESAT](https://gdal.org/en/stable/drivers/raster/esat.html)
- [Envisat](https://earth.esa.int/eogateway/missions/envisat), European Space Agency (address from GDAL, not opened)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From GDAL: two headers of names and values, then data sets for the measurements and for positions on the Earth.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Envisat>
- [gdal: `doc/source/drivers/raster/esat.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/esat.rst)
- [GDAL: ESAT](https://gdal.org/en/stable/drivers/raster/esat.html)
