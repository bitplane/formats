---
id: lerc
name: "LERC"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["lrc"]
mime_types: []
platforms: []
developers: []
first_released: "2010"
date_basis: "sourced"
registry_ids:
  just_solve: "LERC"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["lercImage"]
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# LERC

LERC (Limited Error Raster Compression), also written Lerc, is a format for compressed raster image data. It was developed by [Esri](https://fileformats.archiveteam.org/wiki/ESRI).

It may appear in a file by itself, or as part of [MRF](https://fileformats.archiveteam.org/wiki/Meta_Raster_Format) format, or be used as a compression method in a format such as [GeoTIFF](../g/geotiff.md).

There are two major versions, known as "Lerc1" and "Lerc2".

## How to recognise it

The OptimizeRasters project<https://github.com/Esri/OptimizeRasters/> suggests that the usual filename extension is .lrc.

Lerc2: Files start with ASCII "`Lerc2 `" (note trailing space).

Lerc1: More research needed. Some files start with "`CntZImage `".

Names other tools give it: `Lerc 1 Image`, `Lerc2 bitmap`, `Lerc1 compressed bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture |
| GDAL | decodes the picture: read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Source code at GitHub](https://github.com/Esri/lerc)
- [wuimg](https://codeberg.org/kaleido/wuimg)
See also [Meta Raster Format](https://fileformats.archiveteam.org/wiki/Meta_Raster_Format).

## Documentation

- [LERC Byte Stream Specification](https://github.com/Esri/lerc/blob/master/doc/Lerc_ByteStream_Specification.pdf)

### More links

- [LERC - Limited Error Raster Compression](https://esri.github.io/lerc/)

## Samples

- [dexvert samples: lercImage](https://sembiance.com/fileFormatSamples/image/lercImage/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/LERC>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/LERC), CC0
- [dexvert: `src/format/image/lercImage.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/lercImage.js)
- [gdal: `doc/source/drivers/raster/lerc.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/lerc.rst)
