---
id: standard-product-format-asrp-usrp
name: "Standard Product Format ASRP / USRP"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["gen", "img", "thf"]
mime_types: []
platforms: []
developers: ["DGIWG"]
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Standard Product Format ASRP / USRP

Scanned maps in a standard format defined by DGIWG.

## How to recognise it

A set of files with the same name: `.gen`, `.img`, `.sou` and `.qal`. A `.thf` file can list several maps.

## Versions and variants

| Kind | Map grid |
|---|---|
| ASRP | degrees of latitude and longitude |
| USRP | metres (UTM or UPS) |

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads both kinds through the `.img` or `.thf` file; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL: Standard Product Format](https://gdal.org/en/stable/drivers/raster/srp.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

One picture with a palette and its place on the Earth. The `.img` file holds the pixels. The details of the layout were not looked up in the standard.

## Open questions and notes

- `.gen` is also a design of the [Generations](../g/generations-gen-embroidery.md) embroidery program.

## Sources

- Date: no source
- [gdal: `doc/source/drivers/raster/srp.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/srp.rst)
