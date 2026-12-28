---
id: nexrad-level-iii
name: "NEXRAD Level III radar product"
also_known_as: ["NIDS"]
kinds: ["scientific or geospatial"]
extensions: ["nids"]
mime_types: []
platforms: []
developers: []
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
needs: ["date", "original software", "developer"]
---

# NEXRAD Level III radar product

Level III files are the finished products of the American WSR-88D weather radars: one picture of rain, wind or another measure, with 16 colour steps or up to 256 values, plus symbols and tables.

## How to recognise it

- The file usually starts with a telegram header: a code such as `SDUS54`, the station and a time, then CR CR LF, then a line of six letters for product and radar.
- The binary part after it starts with a 2-byte product number, and 18 bytes later comes a divider of FF FF (hexadecimal).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Py-ART](https://github.com/ARM-DOE/pyart) | Reads the products made of rays (Python) |
| [MetPy](https://github.com/Unidata/MetPy) | Reads rays, rows, symbols and texts (Python) |
| [McIDAS-V](https://www.ssec.wisc.edu/mcidas/doc/mcv_guide/current/data/DataSources.html) | Lists the format among its data sources |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [nexrad.py](https://github.com/Unidata/MetPy/blob/db468230546b0f2b382d23ef13a5088fc498398c/src/metpy/io/nexrad.py), MetPy's reader, with a table of the packets
- [nexrad_level3.py](https://github.com/ARM-DOE/pyart/blob/cd4bfec50244f9d5c80ff4aca79248ad6d81452a/pyart/io/nexrad_level3.py), Py-ART's reader

## Samples

- In the test files of MetPy, folder `staticdata/nids`: [KDDC_N0Q_20200817_0501.nids](https://github.com/Unidata/MetPy/blob/db468230546b0f2b382d23ef13a5088fc498398c/staticdata/nids/KDDC_N0Q_20200817_0501.nids), [KGJX_NAF_20200817_0551.nids](https://github.com/Unidata/MetPy/blob/db468230546b0f2b382d23ef13a5088fc498398c/staticdata/nids/KGJX_NAF_20200817_0551.nids), [KLZK_H0C_20200814_0417](https://github.com/Unidata/MetPy/blob/db468230546b0f2b382d23ef13a5088fc498398c/staticdata/nids/KLZK_H0C_20200814_0417), [KOUN_SDUS24_N1QTLX_201305202016](https://github.com/Unidata/MetPy/blob/db468230546b0f2b382d23ef13a5088fc498398c/staticdata/nids/KOUN_SDUS24_N1QTLX_201305202016) and others

## Original software

Not found. The files come from the radar's own computers. archive.org was searched on 28 December 2026 and has only reports about the radar; the pages of the weather service at noaa.gov refuse automatic readers.

## Related formats

- [NEXRAD Level II radar data](../n/nexrad-level-ii.md): the raw data of the same radars
- [GINI satellite image](../g/goes-gini.md): the satellite pictures of the same broadcast

## Technical specification

Numbers have their most significant byte first.

| Part | Bytes | Content |
| --- | --- | --- |
| Telegram header | 30 | Text, may be missing |
| Message header | 18 | Product number (2), date (2), seconds (4), length (4), sender (2), receiver (2), number of blocks (2) |
| Product description | 102 | Divider −1 (2), latitude and longitude in thousandths of a degree (4 each), height in feet (2), product number (2), mode (2), scan pattern (2), times, 16 thresholds (2 each), and at the end the offsets of the three blocks below, in 2-byte words |
| Symbol block | | The picture |
| Graphic block | | Tables in pages |
| Text block | | Text |

The blocks after the description may be one bzip2 stream.

**Symbol block**: divider −1 (2), number 1 (2), length (4), number of layers (2). Each layer has a divider −1 (2), a length (4) and then packets. A packet starts with a 2-byte code.

| Code | Packet |
| --- | --- |
| AF1F | Rays with 16 levels, run-length coded |
| 16 | Rays with 256 levels, plain bytes |
| BA07 | Rows with 16 levels, run-length coded |
| 17, 18 | Rainfall rows |
| 28, 29 | A general data tree in XDR form |
| others | Text, lines, wind barbs, storm symbols |

**Packet AF1F**: first cell (2), cells per ray (2), centre (2 + 2), scale (2), number of rays (2). Each ray has its length in 2-byte words (2), its start angle and its width in tenths of a degree (2 each), then runs: one byte each, the upper four bits are the length and the lower four the level.

**Packet BA07**: the rest of the code (`8000 00C0`), start position (2 + 2), scales as whole and fraction parts (4 × 2), number of rows (2), the number 2 (2). Each row has its length in bytes (2) and the same runs.

The meaning of the 16 levels is in the 16 thresholds of the product description. For many products with 256 levels the first threshold is the lowest measure and the second is the step, both in tenths; level 2 stands for the lowest measure. Levels 0 and 1 are no measures.

## Open questions and notes

- A file may be packed with zlib as a whole. MetPy unpacks them and then reads a second telegram header.
- The radar service publishes format documents on its site, but this site does not let programs of our kind read it. The layout comes from the two readers.

## Sources

- Date: no source
- [McIDAS-V: data formats and sources](https://www.ssec.wisc.edu/mcidas/doc/mcv_guide/current/data/DataSources.html)
- [nexrad.py](https://github.com/Unidata/MetPy/blob/db468230546b0f2b382d23ef13a5088fc498398c/src/metpy/io/nexrad.py)
- [nexrad_level3.py](https://github.com/ARM-DOE/pyart/blob/cd4bfec50244f9d5c80ff4aca79248ad6d81452a/pyart/io/nexrad_level3.py)
