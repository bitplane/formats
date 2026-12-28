---
id: national-imagery-transmission-format
name: "National Imagery Transmission Format"
also_known_as: ["NITF", "NITFS", "NSIF", "Joint BIIF Profile"]
kinds: ["scientific or geospatial"]
extensions: ["ntf", "nitf", "nsf"]
mime_types: ["application/vnd.nitf"]
platforms: []
developers: ["United States Department of Defense"]
first_released: "1987"
date_basis: "sourced: version 1.0 was approved in 1987, by MIL-HDBK-1300"
registry_ids:
  just_solve: "National Imagery Transmission Format"
  pronom: ["fmt/364", "fmt/365", "fmt/366"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# National Imagery Transmission Format

A file format of the US Department of Defense for satellite and aerial pictures. One file can hold several pictures, drawings, texts and a lot of data about where and how they were taken. NATO has nearly the same format under the name NSIF.

## How to recognise it

Begins with `NITF` and the version as text, such as `NITF02.10`. The NATO version begins with `NSIF01.00`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.0 | 1987 | Approved as a demonstration | [PRONOM fmt/364](https://pronom.nationalarchives.gov.uk/fmt/364), [MIL-HDBK-1300](https://geospatialintelligencetechnology.emilspec.com/MIL-HDBK-1300/page43.html) |
| 1.1 | March 1989 | Files begin with `NITF01.10` | [MIL-HDBK-1300](https://geospatialintelligencetechnology.emilspec.com/MIL-HDBK-1300/page43.html), [GDAL](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/nitf.rst) |
| 2.0 | not found | MIL-STD-2500A | [PRONOM fmt/365](https://pronom.nationalarchives.gov.uk/fmt/365), [NTB list](https://web.archive.org/web/20161228001648/http://www.gwg.nga.mil/ntb/baseline/format.html) |
| 2.1 | not found | MIL-STD-2500B, later MIL-STD-2500C | [PRONOM fmt/366](https://pronom.nationalarchives.gov.uk/fmt/366), [NTB list](https://web.archive.org/web/20161228001648/http://www.gwg.nga.mil/ntb/baseline/format.html) |
| NSIF 1.0 | not found | The NATO standard STANAG 4545 | [NTB list](https://web.archive.org/web/20161228001648/http://www.gwg.nga.mil/ntb/baseline/format.html) |
| JBP-2024.1 | 13 June 2023 | Took the place of MIL-STD-2500C in June 2024. It is a profile of ISO/IEC 12087-5 (BIIF) | [Wikipedia](https://en.wikipedia.org/wiki/National_Imagery_Transmission_Format) |

## What opens it

| Program | What it does |
|---|---|
| [GDAL](https://gdal.org/) | reads 1.1, 2.0, 2.1 and NSIF 1.0: not packed, ARIDPCM, JPEG and VQ. JPEG 2000 needs another driver. Writes 2.1, and 2.0 in part |
| XnView | in its format list. The wiki says it reads only pictures that are not packed |
| [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor) | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wikipedia: National Imagery Transmission Format](https://en.wikipedia.org/wiki/National_Imagery_Transmission_Format), with a list of the standards
- [Reference library for NITFS users: format](https://web.archive.org/web/20161228001648/http://www.gwg.nga.mil/ntb/baseline/format.html) (archived copy; the old web address is gone)
- [GDAL's page on NITF](https://gdal.org/en/stable/drivers/raster/nitf.html)
- [MIL-HDBK-1300](https://geospatialintelligencetechnology.emilspec.com/MIL-HDBK-1300/page43.html), a handbook on the standards around it: how the format came about

## Samples

- [GDAL's collection](https://download.osgeo.org/gdal/data/nitf/), with folders for 1.1, 2.0, 2.1, CADRG and JPEG 2000

## Original software

None recorded yet.

## Related formats

- [JPEG 2000](../j/jpeg-2000-codestream.md) and [JPEG](../j/jpeg.md): used for packing the pictures inside

## Technical specification

The file begins with a header made of text fields of fixed length. It lists the parts that follow, with the length of each part: pictures, drawings, texts and extra data. Every part has its own header. The header of a picture gives its size, its bits per pixel, how it is packed and where on the Earth it lies.

Extra data goes in named fields called tagged record extensions. GDAL reads camera models and exact positions from them.

## Open questions and notes

- This is not the [News Industry Text Format](https://fileformats.archiveteam.org/wiki/News_Industry_Text_Format), which is also called NITF, or the [National Transfer Format](https://fileformats.archiveteam.org/wiki/National_Transfer_Format), which also uses `.ntf`.
- The present website of the NITF technical board refused an automatic visit, so the standards themselves were not opened.

## Sources

- Date: [MIL-HDBK-1300](https://geospatialintelligencetechnology.emilspec.com/MIL-HDBK-1300/page43.html), the page on the history of the standard
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/National_Imagery_Transmission_Format), CC0
- [gdal: `doc/source/drivers/raster/nitf.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/nitf.rst)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 291
- <https://en.wikipedia.org/wiki/National_Imagery_Transmission_Format>
- <https://web.archive.org/web/20161228001648/http://www.gwg.nga.mil/ntb/baseline/format.html>
- <https://download.osgeo.org/gdal/data/nitf/>
