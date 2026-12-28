---
id: nexrad-level-ii
name: "NEXRAD Level II radar data"
also_known_as: ["WSR-88D Archive II", "AR2V", "Message 31"]
kinds: ["scientific or geospatial"]
extensions: ["ar2v", "raw"]
mime_types: []
platforms: []
developers: []
first_released: "<=1999"
date_basis: "sourced limit: a sample file of 3 May 1999"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["original software", "developer"]
---

# NEXRAD Level II radar data

Level II files hold the raw picture of an American weather radar of the type WSR-88D: the echo, speed and other measures along each beam of one full sweep of the sky. The data are rays, not rows, so a viewer has to draw them as a disc.

## How to recognise it

- The file starts with `AR2V00` and two digits and a point, or with `ARCHIVE2.`, then a number of three digits.
- The four letters of the radar station stand at byte 20.
- Newer files go on with a 4-byte length and a bzip2 stream (`BZh`).

## Versions and variants

| Variant | What differs |
| --- | --- |
| `ARCHIVE2.` | Old tapes: messages of type 1 with 8-bit values |
| `AR2V00nn.` | Newer files; messages of type 31 with 8-bit or 16-bit values and more measures |

## What opens it

| Program | What it does |
|---|---|
| [Py-ART](https://github.com/ARM-DOE/pyart) | Reads and draws the sweeps (Python) |
| [MetPy](https://github.com/Unidata/MetPy) | Reads all messages (Python) |
| [McIDAS-V](https://www.ssec.wisc.edu/mcidas/doc/mcv_guide/current/data/DataSources.html) | Lists the format among its data sources |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [nexrad_level2.py](https://github.com/ARM-DOE/pyart/blob/cd4bfec50244f9d5c80ff4aca79248ad6d81452a/pyart/io/nexrad_level2.py), Py-ART's reader
- [nexrad.py](https://github.com/Unidata/MetPy/blob/db468230546b0f2b382d23ef13a5088fc498398c/src/metpy/io/nexrad.py), MetPy's reader

## Samples

- In the test files of MetPy: [KTLX19990503_235621.gz](https://github.com/Unidata/MetPy/blob/db468230546b0f2b382d23ef13a5088fc498398c/staticdata/KTLX19990503_235621.gz), [KTLX20130520_201643_V06.gz](https://github.com/Unidata/MetPy/blob/db468230546b0f2b382d23ef13a5088fc498398c/staticdata/KTLX20130520_201643_V06.gz), [Level2_KFTG_20150430_1419.ar2v](https://github.com/Unidata/MetPy/blob/db468230546b0f2b382d23ef13a5088fc498398c/staticdata/Level2_KFTG_20150430_1419.ar2v), [Level2_FOP1_20191223_003655.ar2v](https://github.com/Unidata/MetPy/blob/db468230546b0f2b382d23ef13a5088fc498398c/staticdata/Level2_FOP1_20191223_003655.ar2v), [Level2_KDDC_20200823_204121.ar2v](https://github.com/Unidata/MetPy/blob/db468230546b0f2b382d23ef13a5088fc498398c/staticdata/Level2_KDDC_20200823_204121.ar2v)

## Original software

Not found. The files come from the radar's own computers. archive.org was searched on 28 December 2026 and has only reports about the radar; the pages of the weather service at noaa.gov refuse automatic readers.

## Related formats

- [NEXRAD Level III radar product](../n/nexrad-level-iii.md): the ready-made pictures of the same radars
- [Universal Format radar data](../r/radar-universal-format.md), [Vaisala IRIS weather radar](../v/vaisala-iris-weather-radar.md): other weather radar formats

## Technical specification

Two readers agree. Numbers have their most significant byte first.

**Volume header**, 24 bytes: name of the format (9 characters), number (3 characters), date (4 bytes: days, where 1 is 1 January 1970), milliseconds of the day (4), station (4 characters).

After it come the messages. In packed files they are cut into bzip2 streams, each with its length in 4 bytes in front. The length may have a minus sign, which the readers ignore.

**Message**: 12 bytes of an old transmission header, then 16 bytes: size in 2-byte words (2), channel (1), type (1), running number (2), date (2), milliseconds (4), number of parts (2), number of this part (2). Every message fills a frame of 2432 bytes, with the exception of type 31, which is only as long as its size says.

**Type 31**, one ray:

| Bytes | Content |
| --- | --- |
| 4 | Station |
| 4 + 2 | Time and date |
| 2 + 4 | Number of the ray, its azimuth as a float |
| 1 + 1 | Compression, spare |
| 2 | Length |
| 1 | Spacing of the rays |
| 1 | Place in the sweep: start, middle or end |
| 1 + 1 | Number of the elevation, sector |
| 4 | Elevation as a float |
| 1 + 1 | Blanking, index mode |
| 2 | Number of blocks |
| 4 each | Offsets of the blocks, from the start of this header |

The blocks `RVOL`, `RELV` and `RRAD` hold constants. The blocks whose names start with `D` hold data: `DREF` echo strength, `DVEL` speed, `DSW ` spread of the speed, and more.

| Bytes of a data block | Content |
| --- | --- |
| 1 + 3 | `D` and the name |
| 4 | Reserved |
| 2 | Number of cells |
| 2 + 2 | Distance of the first cell and width of a cell, in metres |
| 2 + 2 | Thresholds |
| 1 + 1 | Marks, bits per value (8 or 16) |
| 4 + 4 | Scale and offset as floats |
| the rest | One value per cell, from the radar outwards |

Measure = (value − offset) ÷ scale. The value 0 means below the threshold and 1 means that the distance is not certain.

**Type 1**, the older ray, has fixed fields and offsets of up to three rows of 8-bit values:

| Row | Meaning of a value above 1 |
| --- | --- |
| Echo strength | (value − 66) ÷ 2 |
| Speed | (value − 129) ÷ 2, or value − 129, as the ray's resolution field says |
| Spread | (value − 129) ÷ 2 |

## Open questions and notes

- The radar service publishes format documents on its site, but this site does not let programs of our kind read it. The layout comes from the two readers.

## Sources

- Date: [KTLX19990503_235621.gz](https://github.com/Unidata/MetPy/blob/db468230546b0f2b382d23ef13a5088fc498398c/staticdata/KTLX19990503_235621.gz), a file with its date in the name
- [McIDAS-V: data formats and sources](https://www.ssec.wisc.edu/mcidas/doc/mcv_guide/current/data/DataSources.html)
- [nexrad_level2.py](https://github.com/ARM-DOE/pyart/blob/cd4bfec50244f9d5c80ff4aca79248ad6d81452a/pyart/io/nexrad_level2.py)
- [nexrad.py](https://github.com/Unidata/MetPy/blob/db468230546b0f2b382d23ef13a5088fc498398c/src/metpy/io/nexrad.py)
