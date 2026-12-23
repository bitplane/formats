---
id: geotiff
name: "GeoTIFF"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["tiff", "tif"]
mime_types: []
platforms: []
developers: ["Jet Propulsion Laboratory"]
first_released: "1994"
date_basis: "sourced"
registry_ids:
  just_solve: "GeoTIFF"
  pronom: ["fmt/155"]
  wikidata: []
  loc: ["fdd000279"]
  dexvert: []
opened_by: "library"
status: draft
needs: ["versions", "specification", "samples"]
---

# GeoTIFF

GeoTIFF is an extension of [TIFF](../t/tiff.md) for containing georeferenced images.  GeoTIFF files can be read by normal TIFF utilities, though they may unintentionally strip out the geospatial data in the process.

## How to recognise it

Not recorded yet.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Geographic Tagged Image File Format (GeoTIFF) | not given | [fmt/155](https://pronom.nationalarchives.gov.uk/fmt/155) |

## What opens it

| Program | What it does |
|---|---|
| Pillow | only as a TIFF file; extra data may be ignored |
| ImageMagick | only as a TIFF file; extra data may be ignored |
| image-rs | only as a TIFF file; extra data may be ignored |
| GDAL | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

Most multi-format image viewers and editors support TIFF to some extent. Applications listed here have been selected arbitrarily.

- [checkit_tiff (validates baseline TIFFs against textual rules, has special support for GeoTIFF extensions)](https://github.com/SLUB-digitalpreservation/checkit_tiff)

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://www.wikidata.org/wiki/Q1502796>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GeoTIFF), CC0
- [gdal: `doc/source/drivers`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers)
