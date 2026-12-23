---
id: rice-fpack-fits-tile-compression
name: "Rice / fpack FITS tile compression"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["fz"]
mime_types: []
platforms: []
developers: ["NASA HEASARC"]
first_released: "~2001"
date_basis: "sourced; about 2001, says the FITS registry"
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

# Rice / fpack FITS tile compression

A way to pack pictures in [FITS](../f/flexible-image-transport-system.md), the format of astronomy. The picture is cut into tiles, and each is packed by itself, often with a method called Rice. The program fpack makes such files.

## How to recognise it

It is a FITS file, so it begins with `SIMPLE  =`. fpack adds `.fz` to the name.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| CFITSIO | about 2001 | First use | [FITS registry](https://fits.gsfc.nasa.gov/registry/tilecompression.html) |
| 2.0 | November 2006 | Sent in for registration, which followed in March 2007 | [FITS registry](https://fits.gsfc.nasa.gov/registry/tilecompression.html) |
| 2.3 | July 2013 | A new kind of gzip | [FITS registry](https://fits.gsfc.nasa.gov/registry/tilecompression.html) |
| FITS 4.0 | 22 July 2016 | Became part of the FITS standard | [FITS standard](https://fits.gsfc.nasa.gov/fits_standard.html) |

## What opens it

| Program | What it does |
|---|---|
| CFITSIO, with [fpack and funpack](https://heasarc.gsfc.nasa.gov/fitsio/fpack/) (C) | the owner's own library and tools; read and write |
| Astropy (Python) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Tiled image compression convention](https://fits.gsfc.nasa.gov/registry/tilecompression.html), FITS registry: with the full description, version 2.3
- [FITS standard 4.0](https://fits.gsfc.nasa.gov/fits_standard.html)
- [fpack](https://heasarc.gsfc.nasa.gov/fitsio/fpack/), HEASARC: papers and a guide

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [FITS](../f/flexible-image-transport-system.md): the format it belongs to

## Technical specification

The packed tiles are kept in a table inside the FITS file, one row for each tile. The methods are gzip, Rice, H-Compress and the pixel lists of the program IRAF.

## Open questions and notes

None recorded yet.

## Sources

- <https://docs.astropy.org/en/stable/io/fits/usage/image.html>
- <https://heasarc.gsfc.nasa.gov/fitsio/fpack/>
- <https://fits.gsfc.nasa.gov/fits_standard.html>
- Date: <https://fits.gsfc.nasa.gov/registry/tilecompression.html>
