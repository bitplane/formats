---
id: himawari-standard-data
name: "Himawari Standard Data"
also_known_as: ["HSD", "Himawari Standard Format"]
kinds: ["scientific or geospatial"]
extensions: ["DAT"]
mime_types: []
platforms: []
developers: ["Japan Meteorological Agency"]
first_released: "<=2015"
date_basis: "the guide says that the satellite went into operation in July 2015"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Himawari Standard Data

Himawari Standard Data is the full quality format of the Japanese weather satellites Himawari-8 and Himawari-9. A file holds one strip of one of the 16 bands, with 16 bits per pixel, behind eleven header blocks.

## How to recognise it

- The name follows the pattern `HS_H08_yyyymmdd_hhnn_Bbb_cccc_Rjj_Skkll.DAT`: satellite, time, band, area, resolution, and strip kk of ll.
- The first byte is 1 and the next two hold 282, the number and length of the first block. The satellite's name `Himawari-8` or `Himawari-9` stands at byte 6.
- Files are often handed out in bzip2 compression, with `.bz2` behind the name.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Satpy](https://github.com/pytroll/satpy) | Reads and calibrates the bands and joins the strips (Python). Many of its latest changes are marked as written with an AI |
| [McIDAS-V](https://www.ssec.wisc.edu/mcidas/doc/mcv_guide/current/data/DataSources.html) | Lists the format among its data sources |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Himawari standard data user's guide, version 1.3](https://www.data.jma.go.jp/mscweb/en/himawari89/space_segment/hsd_sample/HS_D_users_guide_en_v13.pdf), the Japan Meteorological Agency's full description
- [ahi_hsd.py](https://github.com/pytroll/satpy/blob/86fdd6660b20739529e9e01660464eb294d65eb7/satpy/readers/ahi_hsd.py), Satpy's reader

## Samples

- The Meteorological Satellite Center has a [page with sample data](https://www.data.jma.go.jp/mscweb/en/himawari89/space_segment/sample_hisd.html), for example [band 1 of the whole disk, 23 June 2017](https://www.data.jma.go.jp/mscweb/en/himawari89/space_segment/hsd_sampleB/HS_H08_20170623_0250_B01_FLDK.zip)

## Original software

The agency makes the files itself. No program of its own for that was found, but it offers [example programs in C](https://www.data.jma.go.jp/mscweb/en/himawari89/space_segment/spsg_sample.html):

- [sample_code_130.zip](https://www.data.jma.go.jp/mscweb/en/himawari89/space_segment/hsd_sample/sample_code_130.zip), July 2017, reads version 1.3
- [sample_code_121.zip](https://www.data.jma.go.jp/mscweb/en/himawari89/space_segment/hsd_sample/sample_code_121.zip), June 2015, reads version 1.2
- on the same page, programs that turn the files into SATAID, HRIT and NetCDF files

None of them was opened for this page.

## Related formats

- [LRIT and HRIT weather satellite files](../l/lrit-hrit.md): the broadcast form of the same pictures

## Technical specification

Byte 5 of the file gives the byte order: 0 least significant byte first, 1 most significant first. Satpy reads the first kind only.

Every header block starts with its number (1 byte) and its length (2 bytes, but 4 bytes in block 10).

| Block | Length | Content |
| --- | --- | --- |
| 1 | 282 | Basic information, see below |
| 2 | 50 | Bits per pixel (2, always 16), columns (2), lines (2), compression of the data (1: 0 none, 1 gzip, 2 bzip2) |
| 3 | 127 | Projection: longitude below the satellite (8-byte float), column and line scaling factors (4 each), column and line offsets (4-byte floats), distances and radii in km |
| 4 | 139 | Navigation: time, position of the satellite, the sun and the moon |
| 5 | 147 | Calibration, see below |
| 6 | | Comparison with other satellites |
| 7 | | Number of strips (1), number of this strip (1), its first line (2) |
| 8 | varies | Small corrections: a rotation and a table of shifts per line |
| 9 | varies | Number of entries (2), then line number (2) and time (8) for each |
| 10 | varies | Number of entries (2), then line number (2) and number of bad pixels (2) for each |
| 11 | | Spare |
| 12 | | The pixels, without a block header |

**Block 1**: number of header blocks (2, always 11), byte order (1), satellite (16 characters), processing centre (16), area (4), a note (2), time slot as hhmm (2), start, end and creation time (8-byte floats in Modified Julian Days), length of all headers (4), length of the data (4), four quality bytes, version (32 characters), file name (128) and 40 spare bytes.

**Block 5**: band (2), wavelength in µm (8-byte float), valid bits (2: 11, 12 or 14), value of bad pixels (2, always 65535), value outside the scan (2, always 65534), slope and intercept (8-byte floats), then constants for temperature (bands 7 to 16) or for reflectance (bands 1 to 6).

**Pixels** are 16-bit numbers, columns × lines, line by line. Radiance = slope × value + intercept.

A full disc is 22,000 × 22,000 pixels in band 3, 11,000 × 11,000 in bands 1, 2 and 4, and 5,500 × 5,500 in the others.

## Open questions and notes

None recorded yet.

## Sources

- [Himawari standard data user's guide, version 1.3](https://www.data.jma.go.jp/mscweb/en/himawari89/space_segment/hsd_sample/HS_D_users_guide_en_v13.pdf)
- [ahi_hsd.py](https://github.com/pytroll/satpy/blob/86fdd6660b20739529e9e01660464eb294d65eb7/satpy/readers/ahi_hsd.py)
