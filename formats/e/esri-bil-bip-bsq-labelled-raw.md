---
id: esri-bil-bip-bsq-labelled-raw
name: "ESRI BIL / BIP / BSQ labelled raw"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["bil", "bip", "bsq", "hdr"]
mime_types: []
platforms: []
developers: ["Esri"]
first_released: "~1990"
date_basis: "estimate, with a sourced limit of >=1982"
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

# ESRI BIL / BIP / BSQ labelled raw

A simple format for satellite pictures and height maps, used by Esri's ArcGIS and other programs. The pixels are in one file without a header, and a small text file with the extension `.hdr` describes them.

## How to recognise it

A pair of files: `.bil`, `.bip` or `.bsq` for the pixels, and `.hdr` for the description. A color file (`.clr`) can be there too.

## Versions and variants

| Extension | Order of the pixels | Source |
|---|---|---|
| `.bil` | line by line, all bands of a line together | Esri |
| `.bip` | pixel by pixel, all bands of a pixel together | Esri |
| `.bsq` | one whole band after another | Esri |

The height map of the whole world GTOPO30, from the US Geological Survey, comes in the same layout with other endings: `.dem` for the heights and `.hdr` for the header. Its `.src` file, a map of the data sources, has a header with the ending `.sch`. GDAL opens both with its `EHdr` driver. A Matlab function for GTOPO30 always reads the heights with the high byte first.

## What opens it

| Program | What it does |
|---|---|
| ArcGIS | reads |
| GDAL (`EHdr`) | reads and writes: whole numbers of 8, 16 and 32 bits, and 32-bit floating point; reads colour files but does not write them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [BIL, BIP, and BSQ raster files](https://desktop.arcgis.com/en/arcmap/latest/manage-data/raster-and-images/bil-bip-and-bsq-raster-files.htm), Esri: full description
- [GDAL: EHdr](https://gdal.org/en/stable/drivers/raster/ehdr.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [ENVI labelled raster](../e/envi-labelled-raster.md): the same idea with a different `.hdr` file

## Technical specification

The header is lines of a keyword and a value: the number of rows, columns and bands, the bits per pixel, the byte order, and so on. The pixels are not compressed. Whole numbers are unsigned unless the header says otherwise.

## Open questions and notes

None recorded yet.

## Sources

- [ehdrdataset.cpp](https://github.com/OSGeo/gdal/blob/eccd3e61da9b54e1767c127cef9cbcf8da9a760f/frmts/raw/ehdrdataset.cpp), GDAL
- [gtopo30.m](https://github.com/AquaticEcoDynamics/Hawkesbury_Plotting/blob/02298f6ff982c6d0f2f9f2f7d67fd7ea3c9b78b2/tuflowfv/map/mapformats/gtopo30.m), a Matlab reader for GTOPO30
- Date: <https://en.wikipedia.org/wiki/ArcInfo>
- [gdal: `doc/source/drivers/raster/ehdr.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/ehdr.rst)
- [Esri: BIL, BIP, and BSQ raster files](https://desktop.arcgis.com/en/arcmap/latest/manage-data/raster-and-images/bil-bip-and-bsq-raster-files.htm)
