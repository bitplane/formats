---
id: goes-gini
name: "GINI satellite image"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["gini"]
mime_types: []
platforms: []
developers: []
first_released: "<=2000"
date_basis: "sourced limit: a manual of July 2000 names the format"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "original software", "developer"]
---

# GINI satellite image

GINI (GOES Ingest NOAAPORT Interface) is the format in which the American weather service sends out remapped satellite pictures. It is a header block of 512 bytes with 8-bit pixels behind it, often with a line of telegram text in front, and often compressed.

## How to recognise it

- The file starts with a text header of the weather service, for example a `T` code, a station name and a time, with line ends of CR CR LF. This text may itself lie inside compressed data.
- After it comes the binary block. It has no signature: its first bytes are the source, the satellite, the sector and the channel.
- A raw picture ends with a record of the repeated bytes FF 00 (hexadecimal).

## Versions and variants

| Variant | How the pixels are stored |
| --- | --- |
| Raw | Plain bytes |
| zlib | A chain of zlib blocks that holds the header, the records and the end mark |
| PNG | The header block, then a PNG picture instead of the records |

## What opens it

| Program | What it does |
|---|---|
| [MetPy](https://github.com/Unidata/MetPy) | Reads the header and the pixels (Python) |
| [netCDF-Java](https://github.com/Unidata/netcdf-java) | Reads the files as a data set |
| [McIDAS-V](https://www.ssec.wisc.edu/mcidas/doc/mcv_guide/current/data/DataSources.html) | Lists the format among its data sources |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [gini.py](https://github.com/Unidata/MetPy/blob/db468230546b0f2b382d23ef13a5088fc498398c/src/metpy/io/gini.py), MetPy's reader
- [Giniheader.java](https://github.com/Unidata/netcdf-java/blob/60ca3e4ea28774c3a653ed4d27e26e86211c0103/cdm/image/src/main/java/ucar/nc2/iosp/gini/Giniheader.java) and [Giniiosp.java](https://github.com/Unidata/netcdf-java/blob/60ca3e4ea28774c3a653ed4d27e26e86211c0103/cdm/image/src/main/java/ucar/nc2/iosp/gini/Giniiosp.java), the reader of netCDF-Java

## Samples

- In the test files of MetPy: [WEST-CONUS_4km_WV_20151208_2200.gini](https://github.com/Unidata/MetPy/blob/db468230546b0f2b382d23ef13a5088fc498398c/staticdata/WEST-CONUS_4km_WV_20151208_2200.gini), [AK-REGIONAL_8km_3.9_20160408_1445.gini](https://github.com/Unidata/MetPy/blob/db468230546b0f2b382d23ef13a5088fc498398c/staticdata/AK-REGIONAL_8km_3.9_20160408_1445.gini), [NHEM-MULTICOMP_1km_IR_20151208_2100.gini](https://github.com/Unidata/MetPy/blob/db468230546b0f2b382d23ef13a5088fc498398c/staticdata/NHEM-MULTICOMP_1km_IR_20151208_2100.gini), [PR-NATIONAL_1km_PCT_20200320_0446.gini](https://github.com/Unidata/MetPy/blob/db468230546b0f2b382d23ef13a5088fc498398c/staticdata/PR-NATIONAL_1km_PCT_20200320_0446.gini) and others

## Original software

Not found. archive.org was searched on 28 December 2026; the files come from the American weather service's own systems.

## Related formats

- [McIDAS area file](../m/mcidas-area-file.md): another common format for the same pictures
- [NEXRAD Level III radar product](../n/nexrad-level-iii.md): the radar products of the same broadcast

## Technical specification

Two readers agree. Numbers have their most significant byte first. Angles and distances are 3 bytes: the top bit is the sign, the other 23 bits are the value × 10,000.

| Offset | Bytes | Content |
| --- | --- | --- |
| 0 | 1 | Source |
| 1 | 1 | Satellite |
| 2 | 1 | Sector, the area of the map |
| 3 | 1 | Channel or product |
| 4 | 2 | Number of records |
| 6 | 2 | Length of a record |
| 8 | 7 | Year (two digits), month, day, hour, minute, second, hundredths of a second |
| 15 | 1 | Projection: 1 Mercator, 3 Lambert conformal, 5 polar stereographic |
| 16 | 2 | Width |
| 18 | 2 | Height |
| 20 | 3 | Latitude of the first grid point |
| 23 | 3 | Longitude of the first grid point |
| 26 | 11 | Depends on the projection, see below |
| 37 | 1 | Scanning mode |
| 38 | 3 | Latitude where the scale is true |
| 41 | 1 | Resolution in km |
| 42 | 1 | Compression; 128 stands for PNG |
| 43 | 1 | Version |
| 44 | 2 | Length of the header block; 0 stands for 512 |
| 46 | 1 | Whether navigation data follow |

At offset 26, for **Mercator**: resolution (1), latitude and longitude of the last grid point (3 each), two grid steps (2 each). For the **other two**: reserved (1), the longitude that points straight up (3), grid steps in km (3 each), which pole (1).

The **pixels** start after the header block: records × record length bytes, one byte per pixel. The value 255 means no data.

## Open questions and notes

- The two readers split the two-digit years differently: MetPy takes 70 and above as 19xx, netCDF-Java 50 and above.
- MetPy names the first grid point the lower left corner, though the rows start at the top.

## Sources

- Date and full name: [SDI Operator's Manual](https://www.ssec.wisc.edu/mcidas/doc/sdi_man/jul00/SDIHTML-99.HTML), July 2000
- [McIDAS-V: data formats and sources](https://www.ssec.wisc.edu/mcidas/doc/mcv_guide/current/data/DataSources.html)
- [gini.py](https://github.com/Unidata/MetPy/blob/db468230546b0f2b382d23ef13a5088fc498398c/src/metpy/io/gini.py)
- [Giniheader.java](https://github.com/Unidata/netcdf-java/blob/60ca3e4ea28774c3a653ed4d27e26e86211c0103/cdm/image/src/main/java/ucar/nc2/iosp/gini/Giniheader.java)
- [Giniiosp.java](https://github.com/Unidata/netcdf-java/blob/60ca3e4ea28774c3a653ed4d27e26e86211c0103/cdm/image/src/main/java/ucar/nc2/iosp/gini/Giniiosp.java)
