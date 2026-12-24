---
id: gms-vissr-archive
name: "GMS VISSR archive data"
also_known_as: ["VISSR image data", "GVAR-VISSR"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["img"]
mime_types: []
platforms: []
developers: ["Japan Meteorological Agency"]
first_released: "<=1997"
date_basis: "sourced limit: the date of the oldest description"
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

# GMS VISSR archive data

Pictures of the Earth from the Japanese weather satellites GMS-1 to GMS-5 (Himawari), as the Japan Meteorological Agency keeps them. VISSR is the satellite's camera. Each file is one channel at one time, in fixed blocks. There are two layouts, one for GMS-1 to GMS-4 and one for GMS-5; the second is also used for data named GVAR-VISSR.

## How to recognise it

There is no signature. The names for GMS-5 are of the form `VISSR_YYYYMMDD_hhmm_IR1.A.IMG`, with IR1, IR2, IR3 (water vapour) or VIS; those for the older satellites of the form `IR901110.Z23` and `VS901110.Z23`. The file starts with a control block of 16-bit numbers, high byte first, that says at which block the picture starts.

## Versions and variants

| Satellite and channel | Block length in bytes | Control blocks | Parameter blocks | Picture from block | Lines in a block |
|---|---|---|---|---|---|
| GMS-1 to GMS-4, infrared | 14,016 | 1 | 2 to 7 | 8 | 2 |
| GMS-1 to GMS-4, visible | 27,008 | 1 to 2 | 3 to 6 | 7 | 2 |
| GMS-5 and GVAR-VISSR, infrared | 3,664 | 1 to 2 | 3 to 18 | 19 | 1 |
| GMS-5 and GVAR-VISSR, visible | 13,504 | 1 to 2 | 3 to 6 | 7 | 1 |

Blocks are counted from 1.

## What opens it

| Program | What it does |
|---|---|
| satpy | reads the GMS-5 files with its reader `gms5-vissr_l1b` and the older ones with `gms4-vissr_l1b` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [JMA, VISSR format of GMS-5](https://www.data.jma.go.jp/mscweb/en/operation/fig/VISSR_FORMAT_GMS-5.pdf): PDF. All blocks and fields of the GMS-5 and GVAR-VISSR files.
- [JMA, VISSR format of GMS-1 to GMS-4](https://www.data.jma.go.jp/mscweb/en/operation/fig/VISSR_FORMAT_GMS-4.pdf): PDF. The same for the older satellites.
- [JMA, GMS User's Guide, third edition](https://www.data.jma.go.jp/mscweb/en/operation/fig/GMS_Users_Guide_3rd_Edition_Rev1.pdf): PDF, 1997. The satellites, the camera and how a position is worked out.
- [satpy, `gms5_vissr_format.py`](https://github.com/pytroll/satpy/blob/86fdd6660b20739529e9e01660464eb294d65eb7/satpy/readers/gms/gms5_vissr_format.py) and [`gms4_vissr_format.py`](https://github.com/pytroll/satpy/blob/86fdd6660b20739529e9e01660464eb294d65eb7/satpy/readers/gms/gms4_vissr_format.py): the blocks of both layouts as code; [`gms5_vissr_l1b.py`](https://github.com/pytroll/satpy/blob/86fdd6660b20739529e9e01660464eb294d65eb7/satpy/readers/gms/gms5_vissr_l1b.py) and [`gms4_vissr_l1b.py`](https://github.com/pytroll/satpy/blob/86fdd6660b20739529e9e01660464eb294d65eb7/satpy/readers/gms/gms4_vissr_l1b.py): file names and calibration. Its repository has files for Claude and other helpers (`CLAUDE.md`, `AGENTS.md`), and many commits are marked as written with them.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

All numbers have the high byte first. I2 and I4 are whole numbers of 16 and 32 bits.

**Control block:** a row of I2 numbers: number of control blocks, first parameter block, number of parameter blocks, first picture block, all picture blocks, picture blocks in use, first valid line, last valid line, last block. In the files of GMS-5 a table follows from byte 32 on, with the block number of each picture line; −1 means that the line is missing.

**Parameter blocks:** each kind of data has a part of 2,688 bytes: the mode block (satellite, time of the picture, number of lines and pixels, step of the camera), the coordinates, the attitude, the orbit, the calibration of the channels and a simple table of positions. In the infrared files of GMS-5 every part has its own block, and the rest of the block is empty. In the other files several parts share a block.

**Picture line of GMS-5:**

| Channel | Line control | Other data | Pixels |
|---|---|---|---|
| Infrared | 64 | 256 | 3,344 |
| Visible | 64 | 64 | 13,376 |

**Picture line of GMS-1 to GMS-4**, twice in each block:

| Channel | Line control | Other data | Pixels |
|---|---|---|---|
| Infrared | 64 | 256 | 6,688 |
| Visible | 64 | 64 | 13,376 |

A pixel is one byte. It isn't a temperature or a reflection yet: the calibration block has a table with 256 floating-point numbers that turns a pixel of an infrared channel into radiation, and one that turns it into temperature. The picture isn't packed.

**Line control**, the first fields: a data mark (I4) whose bits name the channel (1, 2 and 4 are the three infrared channels, 8 to 64 the four visible sensors), the line number (I4), the kind of line (I4: 1 is a picture line), error marks, the time of the scan as a modified Julian date (8-byte floating point), an angle between the sun and the Earth, and the pixels where the Earth starts and ends in this line.

## Open questions and notes

- The GMS-5 document calls the time of reception in the line control an I4, but gives it eight bytes. satpy takes it for a mistake and reads 8-byte floating point.
- The GMS-1 to GMS-4 document contradicts itself on the first picture block of the visible files: 6 in the list of the control block, 7 in the list of blocks.
- One search found no other public reader than satpy for these files.

## Sources

- [JMA, VISSR format of GMS-5](https://www.data.jma.go.jp/mscweb/en/operation/fig/VISSR_FORMAT_GMS-5.pdf)
- [JMA, VISSR format of GMS-1 to GMS-4](https://www.data.jma.go.jp/mscweb/en/operation/fig/VISSR_FORMAT_GMS-4.pdf)
- [JMA, GMS User's Guide, third edition](https://www.data.jma.go.jp/mscweb/en/operation/fig/GMS_Users_Guide_3rd_Edition_Rev1.pdf)
- [satpy, `gms5_vissr_format.py`](https://github.com/pytroll/satpy/blob/86fdd6660b20739529e9e01660464eb294d65eb7/satpy/readers/gms/gms5_vissr_format.py)
- [`gms4_vissr_format.py`](https://github.com/pytroll/satpy/blob/86fdd6660b20739529e9e01660464eb294d65eb7/satpy/readers/gms/gms4_vissr_format.py)
- [`gms5_vissr_l1b.py`](https://github.com/pytroll/satpy/blob/86fdd6660b20739529e9e01660464eb294d65eb7/satpy/readers/gms/gms5_vissr_l1b.py)
- [`gms4_vissr_l1b.py`](https://github.com/pytroll/satpy/blob/86fdd6660b20739529e9e01660464eb294d65eb7/satpy/readers/gms/gms4_vissr_l1b.py)
