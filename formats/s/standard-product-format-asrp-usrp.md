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
needs: ["date", "original software"]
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

- Small USRP map for GDAL's tests: [`FKUSRP01.GEN`](https://github.com/OSGeo/gdal/blob/446096545852e0bee414b9bf21a3c5b6eca65f74/autotest/gdrivers/data/srp/USRP_PCB0/FKUSRP01.GEN), [`FKUSRP01.IMG`](https://github.com/OSGeo/gdal/blob/446096545852e0bee414b9bf21a3c5b6eca65f74/autotest/gdrivers/data/srp/USRP_PCB0/FKUSRP01.IMG), [`TRANSH01.THF`](https://github.com/OSGeo/gdal/blob/446096545852e0bee414b9bf21a3c5b6eca65f74/autotest/gdrivers/data/srp/USRP_PCB0/TRANSH01.THF). The folders `USRP_PCB4` and `USRP_PCB8` beside it have two more

## Original software

No program of the makers of the maps was found; archive.org has nothing under the names ASRP, USRP and ADRG. The maps were made for several programs. [Global Mapper](https://bluemarblegeo.com/knowledgebase/global-mapper/Formats/ASRP_File.htm) opens them.

## Related formats

None known.

## Technical specification

One picture with a palette and its place on the Earth. The `.img` file holds the pixels. The details of the layout were not looked up in the standard.

## Open questions and notes

- `.gen` is also a design of the [Generations](../g/generations-gen-embroidery.md) embroidery program.

## Sources

- Date: no source
- [gdal: `doc/source/drivers/raster/srp.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/srp.rst)
