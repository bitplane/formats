---
id: national-imagery-transmission-format
name: "National Imagery Transmission Format"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["ntf"]
mime_types: ["application/vnd.nitf"]
platforms: []
developers: []
first_released: "~1989"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "National Imagery Transmission Format"
  pronom: ["fmt/364", "fmt/365", "fmt/366"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["date", "versions"]
---

# National Imagery Transmission Format

National Imagery Transmission Format (NITFS, or NITF) is a family of standards developed by the U.S. Department of Defense. It's a little difficult to figure out the scope of the standards, unless you are fluent in governmentese. In practice, it seems to be mainly used as a raster graphics file format, apparently for satellite imagery and the like.

This format is not related to [News Industry Text Format](https://fileformats.archiveteam.org/wiki/News_Industry_Text_Format). It is also apparently a different thing from the [National Transfer Format](https://fileformats.archiveteam.org/wiki/National_Transfer_Format) (NTF), though this is also used in the geospatial area.

## How to recognise it

Files begin with ASCII characters "`NITF`".

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| National Imagery Transmission Format | 1.0 | [fmt/364](https://pronom.nationalarchives.gov.uk/fmt/364) |
| National Imagery Transmission Format | 2.0 | [fmt/365](https://pronom.nationalarchives.gov.uk/fmt/365) |
| National Imagery Transmission Format | 2.1 | [fmt/366](https://pronom.nationalarchives.gov.uk/fmt/366) |

## What opens it

| Program | What it does |
|---|---|
| GDAL | decodes the picture: NITF 1.1 to 2.1, uncompressed, ARIDPCM, JPEG and VQ; JPEG 2000 needs another driver |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [GDAL](http://www.gdal.org/)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView) (uncompressed images only)

## Documentation

- [Reference Library for NITFS Users: Format](http://www.gwg.nga.mil/ntb/baseline/format.html)

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/National_Imagery_Transmission_Format)

## Samples

- <http://download.osgeo.org/pub/gdal/data/nitf/>

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/National_Imagery_Transmission_Format), CC0
- [gdal: `doc/source/drivers/raster/nitf.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/nitf.rst)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 291
