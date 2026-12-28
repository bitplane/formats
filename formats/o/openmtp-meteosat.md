---
id: openmtp-meteosat
name: "OpenMTP Meteosat image"
also_known_as: ["Open Meteosat Transition Programme format"]
kinds: ["scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: ["EUMETSAT"]
first_released: "<=1998"
date_basis: "the format guide for the related IDS files is dated January 1998"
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

# OpenMTP Meteosat image

OpenMTP is the format of the pictures of the first generation of Meteosat weather satellites in EUMETSAT's archive. A file holds one channel of one half hour's scan, with 8 bits per pixel, behind a text header and a large binary header.

## How to recognise it

- No signature is known. The reader takes the format for granted.
- The first 1345 bytes are text. The binary header after them has a two-letter satellite name, such as `M7`, at its byte 32.
- The full infrared picture is 2500 × 2500 pixels and the full visible one 5000 × 5000.

## Versions and variants

| Variant | What it is |
| --- | --- |
| Full disc | 2500 × 2500 (infrared, water vapour) or 5000 × 5000 (visible) |
| Smaller part | 1250 × 625 from line 1810, or visible 2500 × 1250 from line 3620 |
| Other window | Any size; the header has the first line and first pixel |
| OpenMTP-IDS | A set named ISSCP Data Set. Same family, different records: it holds up to three channels line by line |

## What opens it

| Program | What it does |
|---|---|
| [Meteosatlib](https://github.com/ARPA-SIMC/meteosatlib) | C++ library with small tools that list a file or turn it into NetCDF; for the IDS files there is one that writes PGM |
| [McIDAS-V](https://www.ssec.wisc.edu/mcidas/doc/mcv_guide/current/data/DataSources.html) | Lists the format among those that its local data server reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenMTP.cpp](https://github.com/ARPA-SIMC/meteosatlib/blob/f7a4eae3e285ce157520d1e224c1e02cf9bf4f75/msat/openmtp/OpenMTP.cpp), [OpenMTP_binary_header.cpp](https://github.com/ARPA-SIMC/meteosatlib/blob/f7a4eae3e285ce157520d1e224c1e02cf9bf4f75/msat/openmtp/OpenMTP_binary_header.cpp), [OpenMTP_binary_header.h](https://github.com/ARPA-SIMC/meteosatlib/blob/f7a4eae3e285ce157520d1e224c1e02cf9bf4f75/msat/openmtp/OpenMTP_binary_header.h) and [OpenMTP_image_line.cpp](https://github.com/ARPA-SIMC/meteosatlib/blob/f7a4eae3e285ce157520d1e224c1e02cf9bf4f75/msat/openmtp/OpenMTP_image_line.cpp), Meteosatlib's reader
- [OpenMTP-IDS.hh](https://github.com/ARPA-SIMC/meteosatlib/blob/f7a4eae3e285ce157520d1e224c1e02cf9bf4f75/msat/omtp-ids/OpenMTP-IDS.hh), its reader of the IDS files, which names EUMETSAT's Format Guide 3

## Samples

None recorded yet.

## Original software

Not found. EUMETSAT's site refuses automated readers. The titles on archive.org gave nothing.

## Related formats

- [Meteosat HRI](../m/meteosat-hri.md): the broadcast form of the same pictures
- [Meteosat Second Generation native archive format](../m/meteosat-msg-native.md): the archive form of the later satellites

## Technical specification

From Meteosatlib's source. No second reader was found. Numbers have their most significant byte first.

| Part | Bytes |
| --- | --- |
| Text header | 1345 |
| Binary header, first section | 5175 |
| Binary header, second section | 2636 |
| Binary header, third section | 136,704, or 185,188 in a visible picture made of both detectors |
| Lines | (32 + pixels per line) × lines |

Fields of the first section (offsets from its start, 4-byte whole numbers unless noted):

| Offset | Content |
| --- | --- |
| 0 | Name of the field (8 characters) |
| 8, 12, 16 | Year, day of the year, slot |
| 24, 28 | Date and time as decimal digits |
| 32 | Satellite (2 characters) |
| 36 | Processing: 0 raw, 1 to 3 processed infrared, visible, water vapour, above 3 rectified |
| 40 | Channel: 1 and 2 the two visible detectors, 3 both together, 4 and 5 infrared, 6 and 7 water vapour |
| 44 | Calibration as digits: coefficient (5 characters without the point), space count (3), day (3), slot (2) |
| 60, 64, 68 | Sizes of the second header and of a line, offset of the first pixel in a line |
| 72 | Name of the rectification method (15 characters) |
| 95 | Longitude below the satellite (4-byte float) |
| 111 | Corner of the first pixel: 0 south-east, 1 north-east, 2 north-west, 3 south-west |
| 123, 127 | First line and first pixel |
| 131, 135 | Lines and pixels per line |
| 5155 | Quality of the image |

**Lines**: slot (4 bytes), line number (4), error mark (2), position of the radiometer (2), more fields up to byte 32, then one byte per pixel.

**Calibration**: radiance = coefficient × (pixel − space count). The reader turns infrared and water vapour into temperature, with a formula of its own for each channel. A visible value becomes a percentage: 100 × value ÷ 255.

## Open questions and notes

- The reader calibrates only pictures of Meteosat 7.
- The text header is skipped by the reader; its layout is not known here.

## Sources

- Date: [OpenMTP-IDS.hh](https://github.com/ARPA-SIMC/meteosatlib/blob/f7a4eae3e285ce157520d1e224c1e02cf9bf4f75/msat/omtp-ids/OpenMTP-IDS.hh)
- [McIDAS-V: data formats and sources](https://www.ssec.wisc.edu/mcidas/doc/mcv_guide/current/data/DataSources.html)
- [OpenMTP.cpp](https://github.com/ARPA-SIMC/meteosatlib/blob/f7a4eae3e285ce157520d1e224c1e02cf9bf4f75/msat/openmtp/OpenMTP.cpp)
- [OpenMTP_binary_header.cpp](https://github.com/ARPA-SIMC/meteosatlib/blob/f7a4eae3e285ce157520d1e224c1e02cf9bf4f75/msat/openmtp/OpenMTP_binary_header.cpp)
- [OpenMTP_binary_header.h](https://github.com/ARPA-SIMC/meteosatlib/blob/f7a4eae3e285ce157520d1e224c1e02cf9bf4f75/msat/openmtp/OpenMTP_binary_header.h)
- [OpenMTP_image_line.cpp](https://github.com/ARPA-SIMC/meteosatlib/blob/f7a4eae3e285ce157520d1e224c1e02cf9bf4f75/msat/openmtp/OpenMTP_image_line.cpp)
