---
id: logluv-tiff
name: "LogLuv TIFF"
also_known_as: ["SGILOG", "SGILOG24"]
kinds: ["raster"]
extensions: ["tif"]
mime_types: []
platforms: []
developers: ["Greg Ward Larson, Silicon Graphics"]
first_released: "1998"
date_basis: "sourced; year of the published papers"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["versions", "samples"]
---

# LogLuv TIFF

A way of storing very bright and very dark light levels in a [TIFF](../t/tiff.md) file. Greg Ward Larson of Silicon Graphics designed it for realistic computer pictures. It stores brightness as a logarithm, and colour so that every visible colour fits.

## How to recognise it

A TIFF file with compression number 34676 (32 bits per pixel) or 34677 (24 bits per pixel).

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| SGILOG | 1998 | 32 bits per pixel with run lengths; also a grey kind of 16 bits | [Author's page](http://www.anyhere.com/gward/pixformat/tiffluv.html) |
| SGILOG24 | 1998 | 24 bits per pixel, no run lengths, smaller range | [Author's page](http://www.anyhere.com/gward/pixformat/tiffluv.html) |

## What opens it

| Program | What it does |
|---|---|
| [LibTIFF](https://libtiff.gitlab.io/libtiff/specification/coverage.html) | reads and writes both kinds, marked experimental |
| ImageMagick | as a TIFF file; not checked further |

Pillow names the compression but refuses the colour type.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [LogLuv Encoding for TIFF Images](http://www.anyhere.com/gward/pixformat/tiffluv.html), by its author

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [TIFF](../t/tiff.md): the file structure
- [Radiance HDR](../r/radiance-hdr.md): another format for the same kind of picture

## Technical specification

From the author's page. The 32-bit kind has:

- 16 bits: a sign and the logarithm of the brightness, in steps of 0.3%, covering 38 powers of ten
- 8 bits each: two colour values, CIE u' and v'

The four bytes of the pixels are split into four streams, and each is packed with run lengths.

The 24-bit kind covers about 5 powers of ten in steps of 1.1%, with the colour as one number that points into a map of visible colours.

## Open questions and notes

- The Wikipedia article given by the survey was not found.

## Sources

- Date: no source
- <https://github.com/image-rs/image-tiff/blob/main/CHANGES.md>
- <http://www.anyhere.com/gward/pixformat/tiffluv.html>
- [LibTIFF: TIFF coverage](https://libtiff.gitlab.io/libtiff/specification/coverage.html)
