---
id: gasp-image
name: "GASP image"
also_known_as: ["GAlaxy Surface Photometry image"]
kinds: ["scientific or geospatial"]
extensions: ["dat", "hdr"]
mime_types: []
platforms: []
developers: ["M. G. M. Cawson"]
first_released: "<=1993"
date_basis: "first version of Starlink's converter"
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

# GASP image

GASP (GAlaxy Surface Photometry) was a program for measuring the brightness of galaxies in pictures. An image is a pair of files: `.dat` with the pixels and `.hdr` with the size.

## How to recognise it

- Neither file has a signature. The `.hdr` file has 16 bytes: four 32-bit floating point numbers, of which the second and the fourth are 1.0.
- The `.dat` file has 2 x columns x rows bytes.

## Versions and variants

- None known. The size is at most 1024 x 1024 pixels.

## What opens it

| Program | What it does |
|---|---|
| [Starlink software](https://github.com/Starlink/starlink) | GASP2NDF and NDF2GASP in its CONVERT package read and write the pair |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [gasp2ndf.f](https://github.com/Starlink/starlink/blob/0c8585183907e6a9b78f5b0478c736ad8db57aca/applications/convert/gasp2ndf.f), [con_rgasp.f](https://github.com/Starlink/starlink/blob/0c8585183907e6a9b78f5b0478c736ad8db57aca/applications/convert/libcon/con_rgasp.f) and [con_wgasp.f](https://github.com/Starlink/starlink/blob/0c8585183907e6a9b78f5b0478c736ad8db57aca/applications/convert/libcon/con_wgasp.f), Starlink's reader and writer

## Samples

None recorded yet.

## Original software

- GASP. Its own manual was Starlink document MUD/66, which was not found.

## Related formats

- [Starlink NDF and HDS](../s/starlink-ndf.md): Starlink's own image format

## Technical specification

**`.hdr`**, one record of 16 bytes:

| Offset | Size | Content |
| --- | --- | --- |
| 0 | 4 | Number of columns, as a floating point number |
| 4 | 4 | 1.0, not used |
| 8 | 4 | Number of rows, as a floating point number |
| 12 | 4 | 1.0, not used |

**`.dat`**: the rows one after the other, each pixel a signed 16-bit integer. There is no header and no padding.

- Byte order and floating point form are those of the computer that wrote the files. Nothing in the files names it.
- Starlink's writer drops the last column if the number of columns is odd.

## Open questions and notes

- The layout comes from one reader and writer pair. Whether the first row is the top or the bottom of the picture is not stated there.

## Sources

- [gasp2ndf.f](https://github.com/Starlink/starlink/blob/0c8585183907e6a9b78f5b0478c736ad8db57aca/applications/convert/gasp2ndf.f)
- [con_rgasp.f](https://github.com/Starlink/starlink/blob/0c8585183907e6a9b78f5b0478c736ad8db57aca/applications/convert/libcon/con_rgasp.f)
- [con_wgasp.f](https://github.com/Starlink/starlink/blob/0c8585183907e6a9b78f5b0478c736ad8db57aca/applications/convert/libcon/con_wgasp.f)
- Maker: [Schombert and Smith, The Structure of Galaxies: I](https://archive.org/details/arxiv-1203.2578), 2012, which speaks of "the original GASP package of Cawson"
