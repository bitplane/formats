---
id: sandia-gff
name: "Sandia GFF radar image"
also_known_as: ["GSAT File Format", "GSAT Image File Format"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["gff"]
mime_types: []
platforms: ["any"]
developers: ["Sandia National Laboratories"]
first_released: "<=2006"
date_basis: "sourced limit: Sandia's report about the format"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# Sandia GFF radar image

Images of synthetic aperture radar (SAR) from the test systems of Sandia National Laboratories in the USA. A pixel can hold the strength of the echo alone, or strength and phase together. The other blocks of the file say how the radar was set. GSAT stands for a ground-based test bed for SAR programs.

## How to recognise it

The file starts with `GSATIMG`. The byte order stands at another place in old and new versions, see below.

## Versions and variants

There are two layouts.

| Version | Source |
|---|---|
| 1.x, such as 1.8 | the reader printed in Sandia's report of 2006 |
| 2.5, with 2.0 for the image block | the specification of 2014 |

The report says that the format had been revised several times by 2006.

## What opens it

| Program | What it does |
|---|---|
| [GDAL](https://gdal.org/en/stable/drivers/raster/gff.html) | reads the older layout, by its source; only complex data of 32 bits was tested |
| [sarpy](https://sarpy.readthedocs.io/en/latest/io/complex/gff.html) | reads it; tested on versions 1.8 and 2.5 |

## Documentation

- [GFF specification for SAR systems](https://www.osti.gov/servlets/purl/1171563), revision H, 2014
- [Sandia's report of 2006](https://www.osti.gov/servlets/purl/883137): why the format was made and how it is used
- [GDAL's source](https://github.com/OSGeo/gdal/blob/4fa84be0af2fa200b497b3084f7c554043bb47d7/frmts/gff/gff_dataset.cpp)

## Samples

Sandia had a page with [images of its MiniSAR](https://web.archive.org/web/20170427170014/http://www.sandia.gov/radar/complex-data/) for everyone; it is gone from the site.

- [One of 20 images that the web archive has kept](https://web.archive.org/web/20060624020135/http://www.sandia.gov:80/radar/complex_data/MiniSAR20050519p0003image003.gff)
- [Sandia Mini SAR Complex Imagery](https://web.archive.org/web/20170428045606/http://www.sandia.gov/radar/complex_data/MiniSAR20050519p0009image003.zip), one ZIP file

None of them was opened for this page.

## Original software

[`GFF_Reader.zip`](https://web.archive.org/web/20201018204716/https://www.sandia.gov/radar/complex-data/GFF_Reader.zip), from Sandia's site, saved in 2020. It was not opened for this page.

## Related formats

- [AIRSAR polarimetric](../a/airsar-polarimetric.md): radar images of another American test system
- [TerraSAR-X / COSAR](../t/terrasar-x-cosar.md): complex radar images from a satellite
- [CEOS SAR / image product](../c/ceos-sar-image-product.md): the usual form for radar images from satellites

## Technical specification

**Version 2.5**, from Sandia's specification. A file has a main header, any number of header extensions and the image data at the end. In front of each of them stands the same tag of 32 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 16 | name of the block |
| 16 | 2 | version |
| 18 | 2 | part of the version after the dot |
| 20 | 4 | not used |
| 24 | 4 | size of the block, without this tag |
| 28 | 4 | not used |

The main header is called `GSATIMG` and has 82 bytes. The image data is called `IMAGEDATA`. A reader can skip any extension that it doesn't know. The extensions have a document of their own, which was not found.

**Main header**, counted from the end of the tag:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | bit 0: 0 big-endian, 1 little-endian; bit 1: 0 words of 32 bits, 1 of 64 |
| 4 | 2 | length of the next field |
| 6 | 24 | program that made the image |
| 30 | 4 | pixels in range, the rows |
| 34 | 4 | pixels in azimuth, the columns |
| 38 | 4 | order: 0 pixels of the same azimuth stand together, 1 pixels of the same range |
| 42 | 4 | size of the image data in bytes |
| 46 | 4 | compression: 0 none, 1 JPEG, 2 zlib, 3 JPEG 2000 |
| 50 | 4 | kind of pixel |

The fields after that describe the parts of a pixel and how to scale them. The offsets are added up from the sizes in the specification. The kinds of pixel are:

| Value | Kind |
|---|---|
| 0, 5 | strength, 8 bits without or with sign |
| 1, 6 | strength and phase, 16 bits each |
| 12, 13 | strength and phase, 8 bits each |
| 2 to 4 | complex, whole numbers without sign: 16, 32 or 64 bits |
| 7 to 9 | the same with sign |
| 10, 11 | complex, floating point: 32 or 64 bits |
| 14 | not defined |

**The older layout**, from the reader in Sandia's report. The header is one block:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `GSATIMG`; the reader skips the last byte |
| 8 | 2 | part of the version after the dot |
| 10 | 2 | version |
| 12 | 4 | length of the header |
| 16 | 2 | length of the next field |
| 18 | 24 | program that made the image |
| 42 | 12 | year, month, day, hour, minute and second, 2 bytes each |
| 54 | 2 | byte order: 0 little-endian, else big-endian |
| 56 | 4 | bytes for each pixel; a floating-point number after version 1.7, a whole number before |
| 60 | 4 | number of frames |
| 64 | 4 | kind of pixel: 0 strength in 8 bits, 1 phase and then strength, 16 or 32 bits each, 2 complex floating point, 32 bits each |
| 68 | 4 | order: 0 pixels of the same range stand together, else pixels of the same azimuth |
| 72 | 4 | pixels in range |
| 76 | 4 | pixels in azimuth |
| 80 | 16 | how to scale the values: 4 numbers |
| 96 | 32 | not used |

After that come a comment, the place on the Earth and the settings of the radar.

## Open questions and notes

- The readers don't agree on the size of complex images in the older layout. GDAL's source takes the stored width as twice the real one. Sandia's own reader takes it as it is.

## Sources

- [GFF specification for SAR systems](https://www.osti.gov/servlets/purl/1171563)
- [Sandia's report of 2006](https://www.osti.gov/servlets/purl/883137)
- [GDAL's source](https://github.com/OSGeo/gdal/blob/4fa84be0af2fa200b497b3084f7c554043bb47d7/frmts/gff/gff_dataset.cpp)
