---
id: iraf-imh
name: "IRAF OIF image"
also_known_as: ["IRAF imh", "IRAF pixel file", "OIF"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["imh", "pix"]
mime_types: []
platforms: ["Unix", "Linux", "macOS"]
developers: ["National Optical Astronomy Observatories (NOAO)"]
first_released: "<=1988"
date_basis: "sourced limit: IRAF's own source gives April 1988 for the first version of the header"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "MIME type"]
---

# IRAF OIF image

The old image format of IRAF, a system for astronomers. A picture is two files. The `.imh` file is the header, with the size, the title and keywords like those of [FITS](../f/flexible-image-transport-system.md). The `.pix` file holds the pixels and may be in another folder.

## How to recognise it

Version 1 starts with `imhdr`, written with two bytes for each letter. Version 2 starts with the plain text `imhv2`. The pixel files start with `impix` and `impv2` in the same way.

## Versions and variants

| Version | Date in the source | Header |
|---|---|---|
| 1 | April 1988 | letters with 2 bytes |
| 2 | March 1997 | letters with 1 byte, longer names, and a flag for the byte order of the pixels |

## What opens it

| Program | What it does |
|---|---|
| [IRAF](https://github.com/iraf-community/iraf) | the original system, kept alive by a community; reads and writes both versions |
| [CFITSIO](https://github.com/HEASARC/cfitsio/blob/96aaed655c57fead0465cbd4d975fc72f645f3ec/iraffits.c) | library (C); reads the two files and gives them out as FITS |

## Documentation

- [IRAF: `imhv1.h`](https://github.com/iraf-community/iraf/blob/0c70567aebb779d2b31c38de2e49a0be43f55bc4/sys/imio/iki/oif/imhv1.h) and [`imhv2.h`](https://github.com/iraf-community/iraf/blob/0c70567aebb779d2b31c38de2e49a0be43f55bc4/sys/imio/iki/oif/imhv2.h): the fields of both versions
- [CFITSIO: `iraffits.c`](https://github.com/HEASARC/cfitsio/blob/96aaed655c57fead0465cbd4d975fc72f645f3ec/iraffits.c): the same fields as byte offsets

## Samples

None recorded yet.

## Original software

- [IRAF community](https://iraf-community.github.io/), the current versions

## Related formats

- [Flexible Image Transport System](../f/flexible-image-transport-system.md): the format that IRAF images are often changed into

## Technical specification

From IRAF's header files and CFITSIO. The fields of the `.imh` file, as byte offsets:

| Version 1 | Version 2 | Meaning |
|---|---|---|
| 0 | 0 | `imhdr` or `imhv2` |
| 12 | 6 | length of the header |
| 16 | 10 | type of the pixels |
| none | 14 | the pixels have their bytes swapped |
| 20 | 18 | number of dimensions |
| 24 | 22 | size in each dimension, up to 7 |
| 52 | 50 | size as stored in the pixel file |
| 88 | 86 | place of the pixels in the pixel file |
| 108, 112 | 106, 110 | time of creation and of the last change |
| 120, 124 | 118, 122 | highest and lowest pixel |
| 412 | 126 | name of the pixel file |
| 572 | 382 | name of the header file |
| 732 | 638 | title |

The fixed part has 2052 bytes in version 1 and 2046 in version 2. The keywords follow it.

## Open questions and notes

None recorded yet.

## Sources

- [IRAF: `imhv1.h`](https://github.com/iraf-community/iraf/blob/0c70567aebb779d2b31c38de2e49a0be43f55bc4/sys/imio/iki/oif/imhv1.h)
- [`imhv2.h`](https://github.com/iraf-community/iraf/blob/0c70567aebb779d2b31c38de2e49a0be43f55bc4/sys/imio/iki/oif/imhv2.h)
- [CFITSIO: `iraffits.c`](https://github.com/HEASARC/cfitsio/blob/96aaed655c57fead0465cbd4d975fc72f645f3ec/iraffits.c)
