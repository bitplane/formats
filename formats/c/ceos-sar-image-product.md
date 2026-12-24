---
id: ceos-sar-image-product
name: "CEOS SAR / image product"
also_known_as: ["LGSOWG"]
kinds: ["scientific or geospatial"]
extensions: ["dat"]
mime_types: []
platforms: []
developers: ["Committee on Earth Observation Satellites"]
first_released: "~1984"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "specification", "samples"]
---

# CEOS SAR / image product

Pictures from satellites with radar or cameras, in a form agreed by a committee of space agencies (CEOS). It was used for ERS, JERS-1, Radarsat, PALSAR and Spot.

## How to recognise it

Not found. A product is a set of files; the picture is in one of them, and the others describe it.

## Versions and variants

On compact discs the files of a product keep the parts of the older tapes: volume directory, leader, image, trailer and null volume. The names differ between agencies. These come from [CATALYST's help](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N234.html), which calls the tape format LGSOWG:
- Spot Image and Radarsat: `VOLD_01.DAT`, `LEAD_01.DAT`, `IMAG_01.DAT`, `TRAI_01.DAT`, `NULL_01.DAT`
- ESA: `lea_01.001`, `dat_01.001`, `tra_01.001`, with one set for each band
- Canada Centre for Remote Sensing: one name with the endings `.vol`, `.ldr`, `.img`, `.trl` and `.nul`

ORBIMAGE sold SeaWiFS pictures of the ocean in a [changed CEOS form](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N276.html): the files `annotation`, `image`, `leader`, `null_dvf` and `vdf`, with 8 or 9 bands of 16-bit unsigned numbers.

## What opens it

| Program | What it does |
|---|---|
| GDAL, driver CEOS | reads pictures from Spot Image with 8 bits; no position data |
| GDAL, driver SAR_CEOS | reads radar pictures from Radarsat, JERS-1, ERS and PALSAR, with position data; other products may fail |
| [CATALYST and PCI Geomatica](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N234.html) | read the picture on LGSOWG discs, and [SeaWiFS](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N276.html) products of levels 1B and 2A |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL: CEOS](https://gdal.org/drivers/raster/ceos.html)
- [GDAL: SAR_CEOS](https://gdal.org/drivers/raster/sar_ceos.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None found yet.

## Technical specification

Not written yet.

## Open questions and notes

- The committee itself dates from September 1984, by [Wikipedia](https://en.wikipedia.org/wiki/Committee_on_Earth_Observation_Satellites).

## Sources

- Date: no source
- [gdal: `doc/source/drivers/raster/sar_ceos.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/sar_ceos.rst)
