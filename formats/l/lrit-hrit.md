---
id: lrit-hrit
name: "LRIT and HRIT weather satellite files"
also_known_as: ["xRIT", "Low Rate Information Transmission", "High Rate Information Transmission"]
kinds: ["scientific or geospatial"]
extensions: ["lrit", "hrit"]
mime_types: []
platforms: []
developers: []
first_released: "<=2013"
date_basis: "version 2.8 of the global specification is dated 30 October 2013, says JMA's guide to its own format"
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

# LRIT and HRIT weather satellite files

LRIT and HRIT are the file shapes in which weather satellites send their pictures to receiving stations. A file is a chain of small header records, followed by one strip of the picture or by a text.

## How to recognise it

- The first byte is 0 and the next two are 0 and 16: the primary header record, 16 bytes long. This is all there is; there is no signature.
- Bytes 4 to 7 hold the length of all header records together, most significant byte first.
- The annotation record (type 4) repeats the file's own name as text.

## Versions and variants

| Variant | What differs |
| --- | --- |
| LRIT and HRIT | The same files; the names stand for the slow and the fast broadcast |
| Meteosat (MSG) | Header types 128 (segment identification) and 129 (quality of the lines); a separate prologue file and epilogue file carry the calibration |
| Japan's MTSAT and Himawari | Header types 128 to 132: segment, encryption station, image compensation, observation times, quality |
| NOAA's GOES | Header types 128 to 132: segment, product, structure, Rice compression, name of a data collection file |

## What opens it

| Program | What it does |
|---|---|
| [Satpy](https://github.com/pytroll/satpy) | Reads the Meteosat, MTSAT and Himawari files (Python). Many of its latest changes are marked as written with an AI |
| [goestools](https://github.com/pietern/goestools) | Receives and turns NOAA's GOES files into pictures |
| [GDAL](https://gdal.org/) | Reads Meteosat files, if built with EUMETSAT's decompression library |
| [McIDAS-V](https://www.ssec.wisc.edu/mcidas/doc/mcv_guide/current/data/DataSources.html) | Lists the LRIT files of EUMETCast and of the GOES and Japanese satellites |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [core/hrit.py](https://github.com/pytroll/satpy/blob/86fdd6660b20739529e9e01660464eb294d65eb7/satpy/readers/core/hrit.py), Satpy's reader of the common header records
- [seviri_l1b_hrit.py](https://github.com/pytroll/satpy/blob/86fdd6660b20739529e9e01660464eb294d65eb7/satpy/readers/seviri_l1b_hrit.py), the Meteosat records
- [hrit_jma.py](https://github.com/pytroll/satpy/blob/86fdd6660b20739529e9e01660464eb294d65eb7/satpy/readers/hrit_jma.py), the Japanese records
- [lrit.h](https://github.com/pietern/goestools/blob/80ece1a7ab8a93fb5dfa50d47387ae7c4a8f2a73/src/lrit/lrit.h) and [lrit.cc](https://github.com/pietern/goestools/blob/80ece1a7ab8a93fb5dfa50d47387ae7c4a8f2a73/src/lrit/lrit.cc), goestools' records, with NOAA's own
- [xritheaderparser.cpp](https://github.com/OSGeo/gdal/blob/eccd3e61da9b54e1767c127cef9cbcf8da9a760f/frmts/msg/xritheaderparser.cpp), GDAL's reader of the header chain

## Samples

- [Sample data of the Japan Meteorological Agency](https://www.data.jma.go.jp/mscweb/en/himawari89/space_segment/sample_hrit.html): HRIT and LRIT files of Himawari-8 and Himawari-9, for example [IMG_DK01IR1_201703080230.zip](https://www.data.jma.go.jp/mscweb/en/himawari89/space_segment/hsd_sampleC/IMG_DK01IR1_201703080230.zip)

## Original software

The program that makes the files at the ground stations was not found. Programs of the weather services themselves:

- [Converter from Himawari Standard Data to HRIT](https://www.data.jma.go.jp/mscweb/en/himawari89/space_segment/hsd_sample/sample_code_hrit122.zip), source code of the Japan Meteorological Agency, from [its page of sample data](https://www.data.jma.go.jp/mscweb/en/himawari89/space_segment/spsg_sample.html)
- [Converter from HRIT to NetCDF](https://www.data.jma.go.jp/mscweb/en/himawari89/space_segment/hsd_sample/sample_code_hnetcdf.zip), from the same page
- [PublicDecompWT](https://gitlab.eumetsat.int/open-source/PublicDecompWT), source code of EUMETSAT, unpacks the wavelet compression in the files of the second Meteosat satellites

None of them was opened for this page.

## Related formats

- [Meteosat Second Generation native archive format](../m/meteosat-msg-native.md): the archive form of the same Meteosat pictures
- [Himawari Standard Data](../h/himawari-standard-data.md): the Japanese full quality files
- [NEXRAD Level III radar product](../n/nexrad-level-iii.md), [GINI satellite image](../g/goes-gini.md): other products of the American weather service

## Technical specification

All numbers have their most significant byte first. Each header record starts with its type (1 byte) and its length (2 bytes), which counts these three bytes too. The primary record always comes first; the others may be missing.

| Type | Record | Content after type and length |
| --- | --- | --- |
| 0 | Primary | File type (1 byte: 0 image, 128 Meteosat prologue), length of all header records (4), length of the data in bits (8) |
| 1 | Image structure | Bits per pixel (1), columns (2), lines (2), compression flag (1) |
| 2 | Image navigation | Projection name (32 characters, for example `GEOS(140.70)`, with the longitude below the satellite), column and line scaling factor, column and line offset (4 bytes each, signed) |
| 3 | Image data function | Text that says what a pixel value means |
| 4 | Annotation | The file's name as text |
| 5 | Time stamp | One byte that names the kind of time, days since 1 January 1958 (2), milliseconds of the day (4) |
| 6 | Ancillary text | Text |
| 7 | Key header | For encrypted files |
| 128 and up | Set by each satellite service | See below |

The **Japanese image data function** is lines of `value:=number`, with `_NAME` and `_UNIT` lines, that turn pixel values into temperature or reflectance. Lines between two given points are interpolated by the reader.

| Service | Type 128 |
| --- | --- |
| Meteosat | Satellite (2), channel (1), number of the segment (2), first and last planned segment (2 each), representation of the data (1) |
| Japan | Number of the segment (1), number of segments (1), first line of the segment (2) |
| NOAA | Image number, number of the segment, first column, first line, number of segments, columns and lines of the whole picture (2 each) |

**Pixels** start where the header length says. They are rows from the first line to the last. In Satpy's readers a pixel has 8 bits, 10 bits (packed without gaps, four pixels in five bytes) or 16 bits.

**Compression**: with the flag set, Meteosat files hold a packed stream that EUMETSAT's own library unpacks. NOAA's files may be compressed with the Rice method; record 131 then gives flags (2), pixels per block (1) and lines per packet (1).

**Segments**: a picture of the full disc is cut into strips, one file each. The strips are put together with the numbers of record 128.

## Open questions and notes

- Broadcast files may be encrypted. This page says nothing about keys.
- The public specification of the weather satellite services was not opened. The layout comes from three readers that agree on types 0 to 2.

## Sources

- Date: [Himawari standard data user's guide](https://www.data.jma.go.jp/mscweb/en/himawari89/space_segment/hsd_sample/HS_D_users_guide_en_v13.pdf)
- [McIDAS-V: data formats and sources](https://www.ssec.wisc.edu/mcidas/doc/mcv_guide/current/data/DataSources.html)
- [core/hrit.py](https://github.com/pytroll/satpy/blob/86fdd6660b20739529e9e01660464eb294d65eb7/satpy/readers/core/hrit.py)
- [seviri_l1b_hrit.py](https://github.com/pytroll/satpy/blob/86fdd6660b20739529e9e01660464eb294d65eb7/satpy/readers/seviri_l1b_hrit.py)
- [hrit_jma.py](https://github.com/pytroll/satpy/blob/86fdd6660b20739529e9e01660464eb294d65eb7/satpy/readers/hrit_jma.py)
- [lrit.h](https://github.com/pietern/goestools/blob/80ece1a7ab8a93fb5dfa50d47387ae7c4a8f2a73/src/lrit/lrit.h)
- [lrit.cc](https://github.com/pietern/goestools/blob/80ece1a7ab8a93fb5dfa50d47387ae7c4a8f2a73/src/lrit/lrit.cc)
- [xritheaderparser.cpp](https://github.com/OSGeo/gdal/blob/eccd3e61da9b54e1767c127cef9cbcf8da9a760f/frmts/msg/xritheaderparser.cpp)
