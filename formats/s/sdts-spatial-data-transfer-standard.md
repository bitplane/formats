---
id: sdts-spatial-data-transfer-standard
name: "SDTS (Spatial Data Transfer Standard)"
also_known_as: ["SDTS", "Spatial Data Transfer Standard"]
kinds: ["vector", "raster"]
extensions: ["ddf"]
mime_types: []
platforms: []
developers: ["United States Geological Survey"]
first_released: "<=1993"
date_basis: "sourced limit: version 1 of the vector profile is dated 20 December 1993"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification"]
---

# SDTS (Spatial Data Transfer Standard)

A standard for exchanging map data between computers. The United States Geological Survey gave away much map data in it. One transfer is a group of `.ddf` files with a common first part in their names. Lines, areas, points and height grids each have their own files.

## How to recognise it

Open the file whose name ends in `CATD.DDF`; it lists the others. Each file follows ISO 8211. Byte 5 of the file is `1`, `2` or `3`, byte 6 is `L` and byte 8 is `1` or a space. The first 24 bytes are all printable ASCII.

## Versions and variants

Work on the standard began in 1982. A proposal that came before it was printed in The American Cartographer in January 1988. The standard has three parts, and profiles that say which of its choices a transfer uses:

- Topological Vector Profile: for example the Survey's line graphs (DLG).
- Raster Profile: for example the Survey's elevation models (DEM).

## What opens it

| Program | What it does |
|---|---|
| GDAL before the removal of the driver in January 2025 | reads raster and vector transfers |
| FME | reads both profiles |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The [text of the standard](https://s2k-ftp.cs.berkeley.edu/sequoia/schema/STANDARDS/SDTS/), as plain text in an archive of the University of California, Berkeley:
  - part 1, logical structure: chapters [1](https://s2k-ftp.cs.berkeley.edu/sequoia/schema/STANDARDS/SDTS/part1s1.doc), [2](https://s2k-ftp.cs.berkeley.edu/sequoia/schema/STANDARDS/SDTS/part1s2.doc), [3](https://s2k-ftp.cs.berkeley.edu/sequoia/schema/STANDARDS/SDTS/part1s3.doc) and [4](https://s2k-ftp.cs.berkeley.edu/sequoia/schema/STANDARDS/SDTS/part1s4.doc), and the [annexes](https://s2k-ftp.cs.berkeley.edu/sequoia/schema/STANDARDS/SDTS/part1anx.doc). Chapter 5, which describes the modules and their fields, is missing there
  - part 2, [kinds of features and their attributes](https://s2k-ftp.cs.berkeley.edu/sequoia/schema/STANDARDS/SDTS/part2.doc)
  - part 3, [writing it as ISO 8211 files](https://s2k-ftp.cs.berkeley.edu/sequoia/schema/STANDARDS/SDTS/part3.doc)
  - part 4, [Topological Vector Profile](https://s2k-ftp.cs.berkeley.edu/sequoia/schema/STANDARDS/SDTS/part4.doc), version 1 of 20 December 1993
  - part 5, [Raster Profile](https://s2k-ftp.cs.berkeley.edu/sequoia/schema/STANDARDS/SDTS/rpfeb94.doc), a draft of 1 February 1994
- [GDAL reader for the transfer files](https://github.com/OSGeo/gdal/blob/bb5ea618e23e498e79e8b8e6bd7215ad94bb2103/frmts/sdts) and [its ISO 8211 reader](https://github.com/OSGeo/gdal/blob/bb5ea618e23e498e79e8b8e6bd7215ad94bb2103/frmts/iso8211), version 3.9.0
- [FME: notes on the SDTS reader](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/sdts/sdts.htm)
- [Wikipedia: Spatial Data Transfer Standard](https://en.wikipedia.org/wiki/Spatial_Data_Transfer_Standard)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [USGS ASCII DEM](../u/usgs-ascii-dem.md): the Survey's older text format for heights

## Technical specification

This is what the GDAL reader uses. It isn't the whole standard, which is linked above. The two weren't compared.

**The container (ISO 8211).** A file is one descriptive record and then data records. Each record begins with a 24-byte leader in ASCII:

| Bytes | Contents |
|---|---|
| 0–4 | length of the record, decimal digits, leader included |
| 6 | `L` in the descriptive record, `D` in a data record, `R` when all later records reuse this record's directory |
| 10–11 | length of the field controls (descriptive record only) |
| 12–16 | where the field area starts, from the start of the record |
| 20 | digits used for a field length |
| 21 | digits used for a field position |
| 23 | characters in a field tag |

After an `R` record the later records hold only their field area, with the same lengths.

The directory follows the leader. Each entry is the tag, the length and the position, with the widths given above. Positions count from the start of the field area. Byte 1E (hex) ends the directory. It also ends every field; byte 1F ends a subfield of variable length.

In the descriptive record each field describes one tag: the field controls, the name of the field, the list of subfield names and the list of their formats, parted by 1F. The subfield names are split by `!`, and a leading `*` means that the group repeats. The formats are `A` (text), `I` (whole number in digits), `R` (real number in digits) and `B(n)`, a big-endian binary value of n bits. A width in brackets makes the subfield fixed.

**The files of a transfer**

| Module | Field and subfields | Use |
|---|---|---|
| CATD | `CATD`: `NAME`, `TYPE`, `FILE` | the module names and their files |
| IREF | `IREF`: `XLBL`, `YLBL`, `HFMT`, `SFAX`, `SFAY`, `XORG`, `YORG`, `XHRS`, `YHRS` | axis names, number type of the coordinates, scale, origin, cell size |
| XREF | `XREF`: `RSNM`, `HDAT`, `ZONE` | reference system, datum and zone |
| line modules | `LINE`, `ATID`, `PIDL`, `PIDR`, `SNID`, `ENID`, `SADR` | attributes, left and right area, start and end node, points |
| point modules | `PNTS`, `ATID`, `ARID`, `SADR` | attributes, area, position |
| polygon modules | `POLY`, `ATID` | the area; its outline comes from the lines that name it |
| LDEF | `LDEF`: `CMNM`, `NCOL`, `NROW`, `SOCI`, `SORI`, `INTR`, `RCID` | cell module, size, number of the first column and row, place of a cell's point |
| RSDF | `LYID`, `RSDF`: `OBRP`, `SCOR`; `SADR` | origin of the grid |
| DDSH | `DDSH`: `NAME`, `FMT`, `UNIT`, `ATLB` | number type, unit and label of the cells |
| cell modules | `CELL`: `ROWI`; `CVLS` | one row of cells |

**Coordinates.** `SADR` is a list of x and y pairs. With `HFMT` = `BI32` each is a signed 32-bit big-endian number. The map position is `XORG` + `SFAX` × x and `YORG` + `SFAY` × y. Other types are `BI16`, `BU16`, `BU32`, `BFP32` and `BFP64`.

**Grids.** To read a grid, find its record in LDEF, then the RSDF record whose `LYID` number equals the LDEF record's `RCID`. Each record of the cell module holds one row. `ROWI` is the row number, counted from `SORI`. `CVLS` holds `NCOL` values, left to right: signed 16-bit big-endian for `BI16`, 32-bit floating point big-endian for `BFP32`. `SCOR` = `TL` puts the first row at the top. `INTR` says whether the position belongs to the centre (`CE`) or the top left corner (`TL`) of a cell.

## Open questions and notes

None recorded yet.

## Sources

- [Text of the standard](https://s2k-ftp.cs.berkeley.edu/sequoia/schema/STANDARDS/SDTS/): part 1 (history in the foreword), parts 2 to 4, and the draft of the raster profile
- [GDAL reader for the transfer files](https://github.com/OSGeo/gdal/blob/bb5ea618e23e498e79e8b8e6bd7215ad94bb2103/frmts/sdts)
- [its ISO 8211 reader](https://github.com/OSGeo/gdal/blob/bb5ea618e23e498e79e8b8e6bd7215ad94bb2103/frmts/iso8211)
- [FME: notes on the SDTS reader](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/sdts/sdts.htm)
- [Wikipedia: Spatial Data Transfer Standard](https://en.wikipedia.org/wiki/Spatial_Data_Transfer_Standard)
