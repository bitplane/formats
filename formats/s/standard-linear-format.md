---
id: standard-linear-format
name: "Standard Linear Format"
also_known_as: ["SLF", "MIL-STD-2413"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["slf"]
mime_types: []
platforms: []
developers: ["Defense Mapping Agency"]
first_released: "1983"
date_basis: "sourced: MIL-STD-2413 names 16 May 1983 as the date of the original version"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "second reader"]
---

# Standard Linear Format

The format in which the US Defense Mapping Agency exchanged digital map features between its production systems, on magnetic tape. All data are plain text in fields of fixed length. Lines are stored once as segments, and features only point to them, so two neighbouring areas always share exactly the same border.

## How to recognise it

- The file starts with `DSI00001`, and at offset 8 stands `DSIG`
- Every 1,980 bytes a new block starts with `DSI`, `SEG`, `FEA` or `TXT` and five digits

## Versions and variants

- Coordinates are pairs or triples, geographic, of a map projection, or of a digitizing table
- The contents of a feature's head depend on the product. The standard describes them for the Digital Landmass System, for terrain analysis and for Interim Terrain Data

## What opens it

| Program | What it does |
|---|---|
| [FME](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/slf/slf.htm) | commercial converter, reads terrain data in this format |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MIL-STD-2413](https://everyspec.com/MIL-STD/MIL-STD-2000-2999/MIL-STD-2413_6907/), 22 October 1993, the standard itself, approved for public release
- [FME's page on the records](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/slf/Feature_Representation.htm)

## Samples

None recorded yet.

## Original software

There is no single program. The format is a standard of the US military, and the agency's production systems wrote and read it.

## Related formats

- [ADRG](../a/adrg.md), pictures of maps by the same agency
- [IHO CEDD format](../i/iho-cedd.md), sea charts in the same frame of blocks and groups

## Technical specification

Everything is ASCII, in capital letters except in feature heads and texts. Text fields are filled with spaces at the end, number fields with zeros or spaces at the start. There are no line ends.

**Blocks**

The file is a row of blocks of 1,980 bytes. The first 8 bytes are the kind of record in 3 letters and a number of 5 digits, which starts at 1 for each kind. The other 1,972 bytes continue the record from the block before; fields can be split between blocks. The rest of the last block of each kind is filled with bytes 127. All `DSI` blocks come first, then `SEG`, `FEA` and, if there are any, `TXT`.

**DSI: the data set**

Six groups always follow each other. Each starts with its name of four letters.

| Group | Bytes | Fields and their lengths |
|---|---|---|
| `DSIG` | 80 | product 5, name of the data set 20, edition 3, date made 4 (`YYMM`), date updated 4, date of the SLF version 6 (`YYMMDD`), date of the feature code version 6, reserved 28 |
| `DSSG` | 74 | secrecy 1 (`U` for none), release code 2, date of release 6, handling 21, reserved 40 |
| `DSPG` | 194 | see below |
| `DSMP` | 95 | projection 2, four parameters of 10 each, scale 9, reserved 40 |
| `DSHG` | 140 | edition 3, product specification 15, its date 4 and amendment 3, producer 8, digitizing system 10, processing system 10, grid 2, five accuracies of 4 each, thinned data 1, how often merged with the neighbours in the north, east, south and west 1 each, dates of that 4 each, dates of the oldest and newest source 4 each, collection code 1, criteria 3, conversion code 3, reserved 25 |
| `DSVG` | 54 | place of the group `DSRG` 5, place of the group `DSAG` 5, reserved 40 |

The two places are counted from 1 at the start of the file, block heads included. `DSRG` lists control points and `DSAG` parts of the map with other accuracy.

| Field of `DSPG` | Length |
|---|---|
| type of coordinates: `GEO` geographic, `DIG` of a digitizing table, `MAP` of a projection | 3 |
| horizontal unit, such as `SEC` seconds of arc, `M`, `FT` | 3 |
| horizontal step in these units, with a decimal point | 5 |
| datum, ellipsoid | 3, 3 |
| vertical unit; spaces if there are no heights | 3 |
| vertical step | 5 |
| zero level of heights, zero level of soundings | 4, 4 |
| latitude and longitude of the origin | 9, 10 |
| x, y and z of the origin | 10 each |
| latitude and longitude of the south-west corner | 9, 10 |
| latitude and longitude of the north-east corner | 9, 10 |
| number of features, points, lines, areas, segments | 6 each |
| reserved | 40 |

Latitudes are written `DDMMSSSSH` and longitudes `DDDMMSSSSH`. The seconds have two digits after a decimal point that is not written, and `H` is `N`, `S`, `E` or `W`.

**SEG: segments**

| Length | Contents |
|---|---|
| 6 | number of the segment |
| 2 | how many features use it |
| 6 + 1 each | number of such a feature, and whether it lies to the left `L`, to the right `R` or on the segment `C` |
| 5 | number of points |
| 6 + 6, or 6 + 6 + 6 each | x (longitude), y (latitude) and perhaps z |

Coordinates are whole numbers, counted in the steps given in `DSPG` from the origin given there. x and y are never negative.

**FEA: features**

| Length | Contents |
|---|---|
| 6 | number of the feature |
| 1 | `P` point, `L` line, `A` area |
| 2 | number n of blocks in the head |
| 40 × n | head, as the product demands |
| 3, or 5 with heights | number of segments |
| 1 + 6 each | direction and number of a segment |

| Direction | Forward | Backward |
|---|---|---|
| next segment | `F` | `R` |
| start of a separate part | `D` | `E` |
| start of a hole in an area | `I` | `J` |

Segments that follow each other share an end point. Areas lie to the left of their border.

**TXT: texts**

A length in 4 digits and then up to 1,968 characters, meant to be read by people.

## Open questions and notes

- The lengths and codes agree with FME's page where that gives any.
- The totals of the groups were added up from the lengths of the fields; the standard doesn't give them.

## Sources

- Date: [MIL-STD-2413](https://everyspec.com/MIL-STD/MIL-STD-2000-2999/MIL-STD-2413_6907/), field "SLF Version Date"
- [FME's page on the records](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/slf/Feature_Representation.htm)
