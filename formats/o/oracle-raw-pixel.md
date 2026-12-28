---
id: oracle-raw-pixel
name: "Oracle Raw Pixel (RPIX)"
also_known_as: ["RPIX", "ORDImage raw pixel"]
kinds: ["raster"]
extensions: ["rpx"]
mime_types: ["image/x-ora-rpix"]
platforms: []
developers: ["Oracle"]
first_released: "<=1999"
date_basis: "sourced limit: Oracle's guide for release 8.1.5, copyright 1999"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples"]
---

# Oracle Raw Pixel (RPIX)

Plain picture format of the Oracle database, for programs whose own format the database cannot read. A header of at least 34 bytes stands before the bare pixels, so it can also be put in front of other picture data.

## How to recognise it

Begins with `RPIX` (hex `52 50 49 58`).

Report files of ActiveReports also end in `.rpx`, but are XML.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Oracle interMedia, later Oracle Multimedia | part of the database; reads and writes. It takes one or three of the bands |

## Documentation

- [Raw Pixel format, Oracle 12.2](https://docs.oracle.com/en/database/oracle/oracle-database/12.2/aivug/image-raw-pixel-format-for-oracle-multimedia.html): the full description
- [Raw Pixel format, Oracle 9i](https://docs.oracle.com/cd/A97385_01/appdev.920/a88786/mm_raw.htm): an earlier edition, also with a C header
- [Raw Pixel format, Oracle 8i](https://docs.oracle.com/cd/F49540_01/DOC/inter.815/a67293/vir_raw.htm): 1999, for Visual Information Retrieval
- [Picture formats of interMedia 9i](https://docs.oracle.com/cd/A97385_01/appdev.920/a88786/mm_forma.htm): gives the MIME type

## Samples

None recorded yet.

## Original software

- [Oracle 8i](https://archive.org/details/oracle-8i): disc of the database
- [Oracle 8i Client 8.1.7](https://archive.org/details/Oracle_8i_Client_Release_3_v8.1.7_Win95-98-2000-NT_2001): client disc for Windows

## Related formats

None known.

## Technical specification

From Oracle's description. Numbers are unsigned, high byte first.

| Offset | Size | Contents |
|---|---|---|
| 0 | 4 | `RPIX` |
| 4 | 4 | length of the header without the first 4 bytes: 30 or more |
| 8 | 1 | main version, 1 |
| 9 | 1 | sub version, 0 |
| 10 | 4 | width, 1 to 32767 |
| 14 | 4 | height, 1 to 32767 |
| 18 | 1 | compression: 1 none, 2 fax group 3, 3 fax group 4 |
| 19 | 1 | order of pixels: 1 left to right, 2 right to left |
| 20 | 1 | order of rows: 1 top down, 2 bottom up |
| 21 | 1 | bands: 1 by pixel, 2 by row, 3 by plane |
| 22 | 1 | number of bands, 1 to 255 |
| 23 | 1 | band to use as red |
| 24 | 1 | band to use as green, 0 for grey |
| 25 | 1 | band to use as blue, 0 for grey |
| 26 | 8 | zero |

The pixels begin at 4 + the length at offset 4. Each band has 8 bits per pixel. Rows are not filled up, and there is no palette. The two fax compressions are for one-bit pictures with one band.

## Open questions and notes

- The limit of 32767 is one of Oracle's reader, not of the format.
- In the 12.2 edition, the text on compression names other values than its table. The C header gives 1, 2 and 3, as above.

## Sources

- [Raw Pixel format, Oracle 12.2](https://docs.oracle.com/en/database/oracle/oracle-database/12.2/aivug/image-raw-pixel-format-for-oracle-multimedia.html)
- [Raw Pixel format, Oracle 9i](https://docs.oracle.com/cd/A97385_01/appdev.920/a88786/mm_raw.htm)
- [Raw Pixel format, Oracle 8i](https://docs.oracle.com/cd/F49540_01/DOC/inter.815/a67293/vir_raw.htm)
- [Picture formats of interMedia 9i](https://docs.oracle.com/cd/A97385_01/appdev.920/a88786/mm_forma.htm)
