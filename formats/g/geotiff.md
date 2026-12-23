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
status: researched
needs: ["samples"]
---

# GeoTIFF

GeoTIFF is an extension of [TIFF](../t/tiff.md) for containing georeferenced images.  GeoTIFF files can be read by normal TIFF utilities, though they may unintentionally strip out the geospatial data in the process.

## How to recognise it

Not recorded yet.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.0 | not found | community specification | [Wikipedia: GeoTIFF](https://en.wikipedia.org/wiki/GeoTIFF), Library of Congress |
| 1.1 | September 2019 | official OGC standard; works with later map data | [Wikipedia: GeoTIFF](https://en.wikipedia.org/wiki/GeoTIFF) |

"Cloud Optimized GeoTIFF" (COG) is a GeoTIFF arranged so that parts can be read over a network. PRONOM: [fmt/155](https://pronom.nationalarchives.gov.uk/fmt/155).

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads and writes, with the map position |
| Pillow, ImageMagick, image-rs | show it as a TIFF; the map position is ignored |
| [checkit_tiff](https://github.com/SLUB-digitalpreservation/checkit_tiff) | checks files against rules, also for GeoTIFF |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wikipedia: GeoTIFF](https://en.wikipedia.org/wiki/GeoTIFF)
- [Library of Congress: GeoTIFF](https://www.loc.gov/preservation/digital/formats/fdd/fdd000279.shtml)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [TIFF](../t/tiff.md)
- [GeoJP2](../g/geojp2.md): the same idea for JPEG 2000

## Technical specification

A TIFF file with a few extra tags. They give the kind of map projection and the place on Earth of points in the picture. See the documentation.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://www.wikidata.org/wiki/Q1502796>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GeoTIFF), CC0
- [gdal: `doc/source/drivers`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers)
- [Wikipedia: GeoTIFF](https://en.wikipedia.org/wiki/GeoTIFF)
