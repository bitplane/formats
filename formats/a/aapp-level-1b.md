---
id: aapp-level-1b
name: "AAPP level 1b, 1c and 1d"
also_known_as: ["hrpt.l1b", "AAPP l1b", "ATOVS and AVHRR Pre-processing Package files"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["l1a", "l1b", "l1c", "l1d"]
mime_types: []
platforms: ["Unix"]
developers: ["NWP SAF (EUMETSAT)", "Météo-France"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# AAPP level 1b, 1c and 1d

The working files of AAPP, the free package that weather services use to prepare the data of the NOAA and Metop satellites. There is one family of files for each instrument. The one with pictures is `hrpt.l1b`, with the scan lines of the AVHRR camera, their calibration and positions.

## How to recognise it

There is no signature. The file has a header and then one record for each scan line, and all have the same length: 22,016 bytes for `hrpt.l1b`. The length itself is a 16-bit number at byte 10.

## Versions and variants

| File | Record length in bytes |
|---|---|
| AVHRR, `hrpt.l1b` | 22,016 |
| HIRS level 1b | 4,608 |
| AMSU-A level 1b | 2,560 |
| AMSU-B and MHS level 1b | 3,072 |
| MSU level 1b | 1,024 |
| DCS level 1b | 10,752 |
| AMSU-B and MHS level 1c | 4,608 |

- **Level 1a** (`hrpt.l1a`): the same layout as level 1b, with the fields for calibration and position still empty.
- **Level 1b:** raw counts, with calibration and position beside them.
- **Level 1c:** the values turned into temperatures.
- **Level 1d:** several instruments brought to one grid of points.

The document has further layouts for IASI, CrIS, ATMS and other sounders.

## What opens it

| Program | What it does |
|---|---|
| satpy | reads the AVHRR file with its reader `aapp_l1b`, and the level 1c files of AMSU-B and MHS with `aapp_mhs_amsub_l1c` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [AAPP documentation, data formats, version 8.1](https://nwp-saf.eumetsat.int/site/download/documentation/aapp/NWPSAF-MF-UD-003_Formats_v8.1.pdf): PDF. Every field of every file, with types, offsets and scales.
- [satpy, `aapp_l1b.py`](https://github.com/pytroll/satpy/blob/86fdd6660b20739529e9e01660464eb294d65eb7/satpy/readers/aapp_l1b.py): the header and the scan record of the AVHRR file, and the calibration. Its repository has files for Claude and other helpers (`CLAUDE.md`, `AGENTS.md`), and many commits are marked as written with them.
- [satpy, `aapp_mhs_amsub_l1c.py`](https://github.com/pytroll/satpy/blob/86fdd6660b20739529e9e01660464eb294d65eb7/satpy/readers/aapp_mhs_amsub_l1c.py): the level 1c file of AMSU-B and MHS.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [HRPT raw frame file (AVHRR)](../h/hrpt-minor-frame.md): the raw frames that AAPP starts from.
- [AVHRR NOAA Level 1b](../a/avhrr-noaa-level-1b.md): NOAA's archive format, on which this one is based.

## Technical specification

Whole numbers of 16 and 32 bits (I2, I4). The document doesn't say which byte comes first; satpy reads low byte first. AAPP writes them as its computer does.

**Header of `hrpt.l1b`**, 22,016 bytes. The start:

| Offset | Type | Content |
|---|---|---|
| 0 | 3 characters | Site that made the file |
| 4 | I2 | Version of the format |
| 6 | I2 × 2 | Year and day of the version |
| 10 | I2 | Record length |
| 12 | I2 | Block size |
| 14 | I2 | Number of header records |
| 22 | 42 characters | Name of the data set |
| 64 | 8 characters | Processing block |
| 72 | I2 | Satellite: 4 is NOAA 15, 2 NOAA 16, 6 NOAA 17, 7 NOAA 18, 8 NOAA 19, 12 Metop A, 11 Metop B, 13 Metop C |
| 74 | I2 | Instrument |

After it come times, the state of the channels, calibration coefficients and the orbit.

**Scan record**, 22,016 bytes:

| Offset | Type | Content |
|---|---|---|
| 0 | I2 | Line number |
| 2 | I2 × 2 | Year, day of the year |
| 6 | I2 | Clock drift |
| 8 | I4 | Time of day in milliseconds |
| 12 | I2 | Bits of the line. The lowest two give channel 3: 0 is 3A, 1 is 3B, 2 is a change between them |
| 24 | I4 × 2 | Quality of the line |
| 32 | I2 × 3 | Quality of the calibration |
| 38 | I2 | Bit errors in the sync words |
| 48 | I4 × 45 | Calibration of channels 1, 2 and 3A: three sets of five numbers for each |
| 228 | I4 × 18 | Calibration of channels 3B, 4 and 5: two sets of three numbers for each |
| 312 | I4 | State of the position data |
| 316 | I4 | Time of the attitude |
| 320 | I2 × 4 | Roll, pitch and yaw × 1,000, height × 10 |
| 328 | I2 × 153 | For 51 points: height of the sun, view angle, and the angle between the two directions, each × 100 |
| 640 | I4 × 102 | For 51 points: latitude and longitude × 10,000 |
| 1,056 | I2 × 103 | Telemetry of the frame |
| 1,264 | I2 × 10,240 | The picture line |
| 21,752 | I2 × 35 | Header of the TIP data |
| 21,822 | 60 bytes | Telemetry of the satellite's computers |

- **Picture:** 2,048 pixels of five channels, stored pixel by pixel in the order 1, 2, 3, 4, 5. The values are 10-bit counts.
- **Points:** the 51 points are pixels 25, 65, 105 and so on to 2,025.
- **Calibration of channels 1, 2 and 3A:** a slope and an offset for the low counts, a slope and an offset for the high counts, and the count where the two meet. The slopes are × 10,000,000,000 and the offsets × 10,000,000. The three sets are the working one, a test one, and the one from before the launch.
- **Calibration of channels 3B, 4 and 5:** three numbers, × 1,000,000,000, × 1,000,000 and × 1,000,000.
- **Trap:** from AAPP version 7 on, the second slope of channel 3A is to be read as a number without a sign. A negative value needs 2 to the power 32 added before scaling.

**Differences from NOAA's own level 1b file:** the bits for channel 3 have the opposite meaning (at NOAA 0 is 3B and 1 is 3A), and missing lines are filled in with empty records.

**Level 1c of AMSU-B and MHS:** a header of 4,608 bytes and records of 4,608 bytes, all in 32-bit numbers. A record has the line number, year, day and time, quality marks, 90 positions, 90 sets of four angles, the height of the satellite, and at last 90 pixels of five channels. These are temperatures in kelvin × 100.

## Open questions and notes

- The document covers version 8.1 of the package, August 2021. Older versions may differ in the reserved fields.

## Sources

- Date: no source
- [AAPP documentation, data formats, version 8.1](https://nwp-saf.eumetsat.int/site/download/documentation/aapp/NWPSAF-MF-UD-003_Formats_v8.1.pdf)
- [satpy, `aapp_l1b.py`](https://github.com/pytroll/satpy/blob/86fdd6660b20739529e9e01660464eb294d65eb7/satpy/readers/aapp_l1b.py)
- [satpy, `aapp_mhs_amsub_l1c.py`](https://github.com/pytroll/satpy/blob/86fdd6660b20739529e9e01660464eb294d65eb7/satpy/readers/aapp_mhs_amsub_l1c.py)
