---
id: gmljp2
name: "GMLJP2"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["jpf", "jpx"]
mime_types: ["image/jpx"]
platforms: []
developers: ["Open Geospatial Consortium"]
first_released: "2006"
date_basis: "sourced"
registry_ids:
  just_solve: "GMLJP2"
  pronom: []
  wikidata: []
  loc: ["fdd000303"]
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# GMLJP2

GMLJP2 is a metadata standard that enables one to embed geospatial
metadata in georeferenced [JPX](../j/jpx.md) ([JPEG 2000](https://fileformats.archiveteam.org/wiki/JPEG_2000) Part 2) images.

## How to recognise it

Not recorded yet.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.0 | January 2006 | | ArchiveTeam wiki |
| 2.0 | June 2014 | | OGC |

## What opens it

| Program | What it does |
|---|---|
| GDAL (with OpenJPEG) | reads and writes, with the map position |
| any JP2 reader (such as Pillow and ImageMagick) | shows the picture; the map position is ignored |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GML in JPEG 2000 for Geographic Imagery Encoding](http://www.opengeospatial.org/standards/gmljp2), now known as Version 1.0
- [OGC® GML in JPEG 2000 (GMLJP2) Encoding Standard Part 1: Core](http://docs.opengeospatial.org/is/08-085r4/08-085r4.html), known as Version 2.0

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [GeoJP2](../g/geojp2.md): the same purpose, based on GeoTIFF
- [JPX](../j/jpx.md): the format it is built on

## Technical specification

What the ArchiveTeam wiki says:

### Format

GMLJP2 data is [XML](https://fileformats.archiveteam.org/wiki/XML)-based, and is stored in "`xml `" boxes nested inside "`asoc`" boxes.

Because "`asoc`" boxes are only defined in the JPX specification, and not in the JP2 specification, GMLJP2 files must be labeled (branded) as JPX format instead of [JP2](../j/jp2.md) format. However, some invalid GMLJP2 files labeled as JP2 do exist.

Version 1.0 was approved on January 20, 2006.  Version 2.0 was approved by OGC on June 30, 2014.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/GMLJP2>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GMLJP2), CC0
- [OGC: GMLJP2 2.0](https://docs.ogc.org/is/08-085r4/08-085r4.html)
- [GDAL: JP2OpenJPEG driver](https://gdal.org/en/stable/drivers/raster/jp2openjpeg.html)
