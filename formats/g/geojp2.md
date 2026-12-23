---
id: geojp2
name: "GeoJP2"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["jp2"]
mime_types: ["image/jp2"]
platforms: []
developers: []
first_released: "~2003"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "GeoJP2"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: draft
needs: ["date", "versions"]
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

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow | only as a JP2 file; extra data may be ignored |
| ImageMagick | only as a JP2 file; extra data may be ignored |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GeoJP2](http://www.lizardtech.com/download/geo/geotiff_box.txt) (unofficial?) specification.

## Samples

- [Sentinel-2 Test Data](ftp://208.49.187.169/S2_Test_Product/) - European Space Agency test dataset with JP2s that contain GeoTIFF boxes (description [here](https://sentinel.esa.int/web/sentinel/user-guides/sentinel-2-msi/test-data)).

## Original software

None recorded yet.

## Related formats

- [GMLJP2](../g/gmljp2.md) is an alternative, XML-based standard for embedding geospatial metadata in [JPEG 2000](https://fileformats.archiveteam.org/wiki/JPEG_2000) images.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Licensing and trademark issues

GeoJP2 was first implemented by Mapping Science Inc., which made the specification available under certain licensing restrictions. Mapping Science was subsequently bought by LizardTech, Inc., which made the specification publicly available. Interestingly, LizardTech advises against using the term "GeoJP2" because of trademark issues, but it doesn't provide any alternative name (other than "The GeoTIFF Box Specification for JPEG 2000 Metadata").

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GeoJP2), CC0
