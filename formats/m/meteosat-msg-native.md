---
id: meteosat-msg-native
name: "Meteosat Second Generation native archive format"
also_known_as: ["MSG native", "EUMETSAT Archive native format", "SEVIRI Level 1.5 native"]
kinds: ["scientific or geospatial"]
extensions: ["nat"]
mime_types: []
platforms: []
developers: ["EUMETSAT"]
first_released: "~2003"
date_basis: "sourced; the satellites came into service in 2003 or 2004"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# Meteosat Second Generation native archive format

This is the form in which EUMETSAT's archive hands out pictures of the second generation of Meteosat satellites. One file holds all twelve channels of one scan of the Earth, line by line, with 10 bits per pixel.

## How to recognise it

- The usual file starts with the text `FormatName                  : NATIVE`.
- Files without this text part exist too. They start with the binary headers.
- The ending is `.nat`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GDAL](https://gdal.org/) | Reads the pictures (driver MSGN). `HRV:` in front of the file name gives the sharp band, `RAD:` gives radiance. Its own page warns that map positions may not be exact |
| [Satpy](https://github.com/pytroll/satpy) | Reads and calibrates all channels (Python). Many of its latest changes are marked as written with an AI |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No public description by EUMETSAT was found. GDAL's source names a document called "MSG native format 1.5".

- [GDAL: MSGN](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/msgn.rst), the page of the driver
- [msgndataset.cpp](https://github.com/OSGeo/gdal/blob/eccd3e61da9b54e1767c127cef9cbcf8da9a760f/frmts/msgn/msgndataset.cpp) and [msg_reader_core.cpp](https://github.com/OSGeo/gdal/blob/eccd3e61da9b54e1767c127cef9cbcf8da9a760f/frmts/msgn/msg_reader_core.cpp), GDAL's reader
- [seviri_l1b_native.py](https://github.com/pytroll/satpy/blob/86fdd6660b20739529e9e01660464eb294d65eb7/satpy/readers/seviri_l1b_native.py) and [seviri_l1b_native_hdr.py](https://github.com/pytroll/satpy/blob/86fdd6660b20739529e9e01660464eb294d65eb7/satpy/readers/seviri_l1b_native_hdr.py), Satpy's reader with all header fields

## Samples

None recorded yet.

## Original software

- [EUMETSAT Data Tailor 4.3.0](https://anaconda.org/Eumetsat/epct) (EUMETSAT): the maker's open-source program that cuts and converts its data products

The page of the program doesn't name this form of the pictures, so it isn't known whether it reads it. archive.org was searched too, without a result. It was not opened for this page.

## Related formats

- [LRIT and HRIT weather satellite files](../l/lrit-hrit.md): the broadcast form of the same pictures
- [OpenMTP Meteosat image](../o/openmtp-meteosat.md): the archive form of the first generation of Meteosat
- [Metop EPS native format](../m/metop-eps-native.md): the archive form of EUMETSAT's polar satellites

## Technical specification

All binary numbers have their most significant byte first.

| Part | Content |
| --- | --- |
| Text header | Records of 80 characters: 30 for the name, 50 for the value. They give the picked channels, the first and last line and column, and the size and address of the parts `15Header`, `15Data` and `15Trailer` |
| Header | Satellite, orbit, calibration (slope and offset per channel), geometry |
| Lines | One packet per channel and line |
| Trailer | Quality and statistics of the scan |

In Satpy's table the whole header is 450,400 bytes long, or 445,286 without the text part.

**Order of the packets**: for each line come the packets of the picked channels. Channels 1 to 11 have one packet per line. Channel 12, the sharp visible one, has three packets, because its pixels are three times as small.

| Bytes of a packet | Content |
| --- | --- |
| 22 | General packet header, with the length of the packet |
| 16 | Second packet header |
| 1 | Version |
| 2 | Satellite number |
| 10 | Time at which the whole scan (repeat cycle) started |
| 4 | Line number |
| 1 | Channel number, 12 for the sharp visible channel |
| 6 | Mean time when the line was taken |
| 3 | Marks for validity, radiometric and geometric quality |
| the rest | Pixels |

**Pixels** have 10 bits, packed without gaps, the highest bit first. The number of columns is rounded up to a multiple of four, so that a line fills whole bytes. The first line is the southern one and the first pixel of a line is the eastern one: a reader turns the picture by 180 degrees.

Radiance = slope × pixel value + offset, with the numbers of the channel from the header.

## Open questions and notes

- In normal operation the sharp visible channel covers only part of the disc, in two pieces with their own column ranges. The header has the planned place of the two pieces and the trailer the actual one.

## Sources

- Date: <https://en.wikipedia.org/wiki/Meteosat>
- [gdal: `doc/source/drivers/raster/msgn.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/msgn.rst)
- [msgndataset.cpp](https://github.com/OSGeo/gdal/blob/eccd3e61da9b54e1767c127cef9cbcf8da9a760f/frmts/msgn/msgndataset.cpp)
- [msg_reader_core.cpp](https://github.com/OSGeo/gdal/blob/eccd3e61da9b54e1767c127cef9cbcf8da9a760f/frmts/msgn/msg_reader_core.cpp)
- [seviri_l1b_native.py](https://github.com/pytroll/satpy/blob/86fdd6660b20739529e9e01660464eb294d65eb7/satpy/readers/seviri_l1b_native.py)
- [seviri_l1b_native_hdr.py](https://github.com/pytroll/satpy/blob/86fdd6660b20739529e9e01660464eb294d65eb7/satpy/readers/seviri_l1b_native_hdr.py)
