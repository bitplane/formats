---
id: metop-eps-native
name: "Metop EPS native format"
also_known_as: ["EPS native", "Metop AVHRR Level 1b"]
kinds: ["scientific or geospatial"]
extensions: ["nat"]
mime_types: []
platforms: []
developers: ["EUMETSAT"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "second reader"]
---

# Metop EPS native format

This is EUMETSAT's own format for the data of its polar weather satellites, Metop. The picture files come from the AVHRR camera: a chain of records, one of them for each scan line, with five channels of 16-bit values.

## How to recognise it

- The file starts with a record of class 1 (first byte 1). Its content is text: lines of a name, an equals sign and a value.
- The ending is `.nat`, as for the [Meteosat files](../m/meteosat-msg-native.md), which start with other text.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Satpy](https://github.com/pytroll/satpy) | Reads the AVHRR pictures (Python). Many of its latest changes are marked as written with an AI |
| [McIDAS-V](https://www.ssec.wisc.edu/mcidas/doc/mcv_guide/current/data/DataSources.html) | Lists the format among its data sources |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [eps_l1b.py](https://github.com/pytroll/satpy/blob/86fdd6660b20739529e9e01660464eb294d65eb7/satpy/readers/eps_l1b.py), Satpy's reader
- [eps_avhrrl1b_6.5.xml](https://github.com/pytroll/satpy/blob/86fdd6660b20739529e9e01660464eb294d65eb7/satpy/etc/eps_avhrrl1b_6.5.xml), the table of all records and fields that it uses

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched. EUMETSAT's own site was not looked at, because it refuses automated readers.

## Related formats

- [AVHRR NOAA Level 1b](../a/avhrr-noaa-level-1b.md): the American format for the same camera
- [Meteosat Second Generation native archive format](../m/meteosat-msg-native.md): EUMETSAT's archive format for Meteosat

## Technical specification

From Satpy's reader. No second reader was found. Numbers have their most significant byte first.

Every record starts with 20 bytes:

| Bytes | Content |
| --- | --- |
| 1 | Class: 1 main product header, 2 second product header, 3 pointers, 4 and 5 global data, 6 and 7 variable data, 8 measurement |
| 1 | Instrument group |
| 1 | Subclass |
| 1 | Version of the subclass |
| 4 | Length of the record, with these 20 bytes |
| 6 | Start time |
| 6 | End time |

A **measurement record** (class 8, subclass 2) holds one scan line:

| Bytes | Content |
| --- | --- |
| 1 + 1 | Marks: worse than normal because of the instrument, or of the processing |
| 2 | Pixels per line, *n*: 2048 in full files, 409 in thinned ones |
| 5 × *n* × 2 | Radiances: all pixels of channel 1, then of channel 2, 3, 4 and 5 |
| 4 | Time of the angles |
| 3 × 2 | Roll, pitch and yaw |
| 4, 4 | State of the navigation, height of the satellite |
| | Angles and positions of the first and last pixel and of points between them, each 40th or 20th pixel |
| | Quality marks, clouds and more |

The radiances are signed 16-bit numbers. Channels 1, 2, 4 and 5 are divided by 100 and channel 3 by 10,000. Channel 3 is either 3a, a reflected light channel, or 3b, a heat channel; a mark in the line tells which.

Latitudes and longitudes are 4-byte numbers divided by 10,000.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [McIDAS-V: data formats and sources](https://www.ssec.wisc.edu/mcidas/doc/mcv_guide/current/data/DataSources.html)
- [eps_l1b.py](https://github.com/pytroll/satpy/blob/86fdd6660b20739529e9e01660464eb294d65eb7/satpy/readers/eps_l1b.py)
- [eps_avhrrl1b_6.5.xml](https://github.com/pytroll/satpy/blob/86fdd6660b20739529e9e01660464eb294d65eb7/satpy/etc/eps_avhrrl1b_6.5.xml)
