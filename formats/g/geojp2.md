---
id: geojp2
name: "GeoJP2"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["jp2"]
mime_types: ["image/jp2"]
platforms: []
developers: ["Mapping Science"]
first_released: "~2003"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "GeoJP2"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# GeoJP2

GeoJP2 is an extension of the [JP2](../j/jp2.md) image format that enables one to include geospatial
metadata in georeferenced JP2 ([JPEG 2000](https://fileformats.archiveteam.org/wiki/JPEG_2000) Part 1) images. This is done by using two UUID boxes:

- A GeoTIFF box, which contains a degenerate [GeoTIFF](../g/geotiff.md) file
- A world file box, which contains a [World File](https://fileformats.archiveteam.org/wiki/World_File)

GeoJP2 files can be read by normal JP2 / [JPEG 2000](https://fileformats.archiveteam.org/wiki/JPEG_2000) utilities, though they may unintentionally strip out the geospatial data in the process.

## How to recognise it

Not recorded yet.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| GDAL (with OpenJPEG) | reads and writes, with the map position |
| any JP2 reader (such as Pillow and ImageMagick) | shows the picture; the map position is ignored |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The specification used to be at LizardTech's website, as `geotiff_box.txt`; the address no longer works

## Samples

- [Sentinel-2 Test Data](ftp://208.49.187.169/S2_Test_Product/) - European Space Agency test dataset with JP2s that contain GeoTIFF boxes (description [here](https://sentinel.esa.int/web/sentinel/user-guides/sentinel-2-msi/test-data)).

## Original software

None recorded yet.

## Related formats

- [GMLJP2](../g/gmljp2.md) is an alternative, XML-based standard for embedding geospatial metadata in [JPEG 2000](https://fileformats.archiveteam.org/wiki/JPEG_2000) images.

## Technical specification

A JP2 file with an extra box that holds a very small GeoTIFF file, or a "world file" with six numbers. They tell where the picture lies on the map.

## Open questions and notes

GeoJP2 was first made by Mapping Science, which published the specification under a licence with limits. LizardTech later bought the company and made it public. LizardTech advised against using the name "GeoJP2" (ArchiveTeam wiki).

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GeoJP2), CC0
- [GDAL: JP2OpenJPEG driver](https://gdal.org/en/stable/drivers/raster/jp2openjpeg.html)
