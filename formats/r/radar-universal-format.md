---
id: radar-universal-format
name: "Universal Format radar data"
also_known_as: ["UF"]
kinds: ["scientific or geospatial"]
extensions: ["uf"]
mime_types: []
platforms: []
developers: []
first_released: "1980"
date_basis: "sourced: article of November 1980, named in Py-ART's reader"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["original software"]
---

# Universal Format radar data

Universal Format is an exchange format for weather radar data, described in print in 1980; one of its fields is the name of a tape. Each record holds one beam of the radar, with one or more measures along it.

## How to recognise it

- The letters `UF` stand at byte 0, 2 or 4, as the file may have no, 2-byte or 4-byte lengths round each record.
- The next two bytes are the length of the record in 2-byte words.

## Versions and variants

| Variant | What differs |
| --- | --- |
| Plain | Records one after the other |
| 2-byte or 4-byte lengths | The length of each record stands in front of it and behind it |

## What opens it

| Program | What it does |
|---|---|
| [Py-ART](https://github.com/ARM-DOE/pyart) | Reads and writes the files (Python) |
| [LROSE](https://github.com/NCAR/lrose-core) | Tools of the American atmospheric research centre NCAR; its Radx library reads and writes the files. Many of its latest changes are marked as written with an AI |
| [McIDAS-V](https://www.ssec.wisc.edu/mcidas/doc/mcv_guide/current/data/DataSources.html) | Lists the format among its data sources |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [UfData.hh](https://github.com/NCAR/lrose-core/blob/c534365547c7197f5fb20338c041734f770483fc/codebase/libs/Radx/src/include/Radx/UfData.hh), the full table of fields with comments, in LROSE
- [uffile.py](https://github.com/ARM-DOE/pyart/blob/cd4bfec50244f9d5c80ff4aca79248ad6d81452a/pyart/io/uffile.py), Py-ART's reader, which names the article: Barnes, *Bulletin of the American Meteorological Society*, volume 61, number 11

## Samples

- Py-ART: [example_uf_ppi.uf](https://github.com/ARM-DOE/pyart/blob/cd4bfec50244f9d5c80ff4aca79248ad6d81452a/pyart/testing/data/example_uf_ppi.uf), a small file for its tests
- open-radar-data: [20110427_164233_rvp8-rel_v001_SUR.uf.gz](https://github.com/openradar/open-radar-data/blob/012b4d52fa65ef778980cfe8ebfdb77b3ab87803/data/20110427_164233_rvp8-rel_v001_SUR.uf.gz), [CHL19950617_182848.uf.gz](https://github.com/openradar/open-radar-data/blob/012b4d52fa65ef778980cfe8ebfdb77b3ab87803/data/CHL19950617_182848.uf.gz), [MC3E_NPOL_2011_0524_2356_hid.uf.gz](https://github.com/openradar/open-radar-data/blob/012b4d52fa65ef778980cfe8ebfdb77b3ab87803/data/MC3E_NPOL_2011_0524_2356_hid.uf.gz) (packed with gzip)

## Original software

Not found. It is a format for exchange between radars and institutes, and no source names one program that first wrote it. The programs above write it too.

## Related formats

- [NEXRAD Level II radar data](../n/nexrad-level-ii.md), [Vaisala IRIS weather radar](../v/vaisala-iris-weather-radar.md): other weather radar formats

## Technical specification

Two readers agree. All fields are 2 bytes, most significant byte first. Positions count 2-byte words from 1. Angles are degrees × 64.

**Mandatory header**, 45 words:

| Word | Content |
| --- | --- |
| 1 | `UF` |
| 2 | Length of the record in words |
| 3, 4, 5 | Positions of the optional, the local and the data header |
| 6, 7, 8 | Number of the record, the volume and the ray |
| 9, 10 | Number of the record within the ray, number of the sweep |
| 11–14, 15–18 | Names of the radar and the site (8 characters each) |
| 19–24 | Latitude and longitude: degrees, minutes, seconds × 64 |
| 25 | Height of the antenna in metres |
| 26–31 | Year (two digits), month, day, hour, minute, second |
| 32 | Time zone (2 characters) |
| 33, 34 | Azimuth and elevation of the beam |
| 35 | Kind of sweep: 1 constant elevation, 3 constant azimuth, and others |
| 36, 37 | Fixed angle, speed of the sweep |
| 38–40 | Date when the file was made |
| 41–44 | Who made it (8 characters) |
| 45 | Value for missing data |

**Data header**: number of measures in the ray, number of records of the ray, number of measures in this record; then for each measure a name of two characters (`DZ` echo strength, `VE` speed, `SW` spread of the speed) and the position of its field header.

**Field header**:

| Word | Content |
| --- | --- |
| 1 | Position of the first value |
| 2 | Scale factor |
| 3, 4 | Distance of the first cell: km, and metres to add |
| 5, 6 | Spacing of the cells in metres, number of cells |
| 7–18 | Depth of a cell, widths of the beam, bandwidth, polarisation, wavelength and more |
| 19 | Bits per value, 16 |
| 20 and up | More fields for speed and for reflected power |

**Values** are signed 16-bit numbers from the radar outwards. Measure = value ÷ scale factor.

## Open questions and notes

None recorded yet.

## Sources

- Date: [uffile.py](https://github.com/ARM-DOE/pyart/blob/cd4bfec50244f9d5c80ff4aca79248ad6d81452a/pyart/io/uffile.py)
- [McIDAS-V: data formats and sources](https://www.ssec.wisc.edu/mcidas/doc/mcv_guide/current/data/DataSources.html)
- [UfData.hh](https://github.com/NCAR/lrose-core/blob/c534365547c7197f5fb20338c041734f770483fc/codebase/libs/Radx/src/include/Radx/UfData.hh)
