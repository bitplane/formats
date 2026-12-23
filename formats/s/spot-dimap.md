---
id: spot-dimap
name: "Spot DIMAP"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["dim", "xml"]
mime_types: []
platforms: []
developers: ["Spot Image"]
first_released: "~2002"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Spot DIMAP

The way pictures from SPOT satellites are delivered. An XML file describes the picture, and a separate file holds it.

## How to recognise it

A folder with one of the files in the table below.

## Versions and variants

| Version | Main file |
|---|---|
| DIMAP 1 | `METADATA.DIM` |
| DIMAP 2 | `VOL_PHR.XML` |
| DIMAP 2, VHR-2020 | `VOL_PNEO.XML` |

From GDAL's documentation.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads all three; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL: Spot DIMAP](https://gdal.org/en/stable/drivers/raster/dimap.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [TIFF](../t/tiff.md): the usual format of the picture
- [SPOT satellite scene](../s/spot-satellite-scene.md): an older format for the same satellites

## Technical specification

The XML file names the picture file and says what each band is and where on the Earth the picture lies. The picture file is often a TIFF file. A product can have several parts.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [gdal: `doc/source/drivers/raster/dimap.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/dimap.rst)
