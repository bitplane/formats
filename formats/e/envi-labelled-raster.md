---
id: envi-labelled-raster
name: "ENVI labelled raster"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["hdr", "img", "dat"]
mime_types: []
platforms: []
developers: []
first_released: "~1994"
date_basis: "estimate, with a sourced limit of >=1994"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# ENVI labelled raster

The format of ENVI, a program for satellite and aerial pictures. The pixels are in one file without a header, and a small text file with the extension `.hdr` describes them.

## How to recognise it

A pair of files: any extension for the pixels, and `.hdr` for the description.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads and writes: all three pixel orders, most kinds of numbers |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL: ENVI](https://gdal.org/en/stable/drivers/raster/envi.html)

## Samples

None recorded yet.

## Original software

- ENVI, NV5 Geospatial Software, commercial

## Related formats

- [ESRI BIL / BIP / BSQ labelled raw](../e/esri-bil-bip-bsq-labelled-raw.md): the same idea with a different `.hdr` file
- [ER Mapper Raster](../e/er-mapper-raster.md): the same idea with an `.ers` file

## Technical specification

The pixels are stored whole band after whole band (BSQ), line by line (BIL) or pixel by pixel (BIP). Values can be whole numbers of 8, 16 or 32 bits, or real or complex floating-point numbers. The text file can also give the position on the map.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/NV5_Geospatial_Solutions>
- [gdal: `doc/source/drivers/raster/envi.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/envi.rst)
- [Wikipedia: NV5 Geospatial Solutions](https://en.wikipedia.org/wiki/NV5_Geospatial_Solutions)
