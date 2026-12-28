---
id: golden-software-surfer-grid
name: "Golden Software Surfer grid"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["grd"]
mime_types: []
platforms: ["Windows"]
developers: ["Golden Software"]
first_released: "~1985"
date_basis: "estimate, with a sourced limit of >=1983"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification", "samples"]
---

# Golden Software Surfer grid

The grid format of Surfer, a map program by Golden Software. A grid is a table of heights or other measurements, not a coloured picture.

## How to recognise it

Extension `.grd`. GDAL's source has these signatures: `DSAA` (text), `DSBB` (binary) and `DSRB` (Surfer 7).

## Versions and variants

| Kind | Source |
|---|---|
| text | GDAL |
| binary | GDAL |
| binary, Surfer 7 | GDAL |

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads and writes the text and older binary kinds; reads Surfer 7 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- GDAL's drivers: [text](https://gdal.org/en/stable/drivers/raster/gsag.html), [binary](https://gdal.org/en/stable/drivers/raster/gsbg.html), [Surfer 7](https://gdal.org/en/stable/drivers/raster/gs7bg.html)

## Samples

None recorded yet.

## Original software

- [Surfer 6](https://archive.org/details/surfer-6) (1996), five disks, and [Surfer 6.04](https://archive.org/details/SurferforWindowsVer604271997) (1997), for Windows
- [Surfer 7](https://archive.org/details/surfer-7) (1999), a CD image
- [Surfer 9](https://archive.org/details/surfer-9) (2009), the installer of version 9.1.352

None of them was opened for this page. The maker sells the current version and has a [trial for 14 days](https://www.goldensoftware.com/products/surfer/).

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Golden_Software>
- [gdal: `doc/source/drivers/raster/gs7bg.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/gs7bg.rst)
- [GDAL: `frmts/gsg`](https://github.com/OSGeo/gdal/tree/4fa84be0af2fa200b497b3084f7c554043bb47d7/frmts/gsg)
