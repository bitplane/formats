---
id: iho-cedd
name: "IHO CEDD format"
also_known_as: ["CEDD", "I.H.O. Format for the Exchange of Digital Hydrographic Data"]
kinds: ["vector", "scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: ["International Hydrographic Organization"]
first_released: "1986"
date_basis: "sourced: Laser-Scan's description names the format's own document, dated November 1986"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["documentation", "samples", "specification"]
---

# IHO CEDD format

An early format for sea charts on magnetic tape. CEDD is the Committee for the Exchange of Digital Data, which made it for the International Hydrographic Organization. Its frame is that of the American [Standard Linear Format](../s/standard-linear-format.md): text in blocks of 1,980 characters, with features that point to numbered pieces of line.

## How to recognise it

The first 12 characters are `DSI00001DSIG`, as in [Standard Linear Format](../s/standard-linear-format.md). `DSPG` at offset 162 tells it apart: there the other format has `DSSG` first.

## Versions and variants

- **Sequential** (`S`): each feature has one segment of its own. Only soundings may have up to 999.
- **Chain-node** (`C`): several features can share a segment, for example the border of two areas.

## What opens it

| Program | What it does |
|---|---|
| [CEDD2I](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/CEDD2I/SRC/RDDSI.SRC) (Fortran, VAX/VMS) | reads it into Laser-Scan's own format |
| [I2CEDD](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/I2CEDD/SRC/I2CEDD.SRC) (Fortran, VAX/VMS) | writes the sequential form |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CEDD format description](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/CONVERT/REFERENCE/CEDD_FORMAT.RNO) by Laser-Scan
- Source of the reader, which names every field: [RDDSI.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/CEDD2I/SRC/RDDSI.SRC) (head), [RDREG.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/CEDD2I/SRC/RDREG.SRC) and [RDACC.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/CEDD2I/SRC/RDACC.SRC) (its last two groups), [FEATUR.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/CEDD2I/SRC/FEATUR.SRC) and [FTRHDR.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/CEDD2I/SRC/FTRHDR.SRC) (features), [SEGMNT.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/CEDD2I/SRC/SEGMNT.SRC) (segments), [RDTXT.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/CEDD2I/SRC/RDTXT.SRC) (texts)
- The format's own document, "I.H.O. Format for the Exchange of Digital Hydrographic Data" (November 1986), was not found.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Standard Linear Format](../s/standard-linear-format.md) has the same blocks, groups and codes.
- [S-57 (electronic navigational chart)](../s/s-57.md) is the later standard of the same organization, built in another way.
- [Laser-Scan IFF](../l/laser-scan-iff.md) is the format on the other side of the two converters.

## Technical specification

From Laser-Scan's description, reader and writer. All data are ASCII text in fields of fixed length. Unused fields hold spaces.

**Blocks.** 1,980 characters each: `DSI`, `FEA`, `SEG` or `TXT`, a number of five digits that starts at 1 for each kind, and 1,972 characters of data. Data run on from block to block. The last block of each kind is filled with bytes 127. The kinds follow in the order given here, so features come before segments; the American format has it the other way round. On tape, 4 bytes with the length stand before each block.

**DSI: the data set.** Places are counted from 1 in the first block.

| Place | Fields and their lengths |
|---|---|
| 9 | `DSIG`, product 5, name of the data set 20, edition 3, date made 4 (`YYMM`), date revised 4, date of the format 6 (`YYMMDD`), date of the feature codes 6, unused 102 |
| 163 | `DSPG`, the coordinates, see below |
| 357 | `DSMP`, projection 2, four parameters of 10 each, scale 9, unused 40 |
| 452 | `DSHG`, recompilations 2, revisions 1, product specification 15, its date 4 and amendment 3, producer 8, digitizing system 10, processing system 10, grid 2, five accuracies of 4 each, thinned data 1, four times the number of merges with a neighbour 1 each, dates of these 4 each, dates of the oldest and newest source 4 each, collection code 1, criteria 3, structure 1 (`S` or `C`), unused 27 |
| 592 | `DSVG`, place of `DSRG` 5, place of the accuracy group 5, unused 40 |
| 646 | the group `DSRG`, if there is one |

| Field of `DSPG` | Length |
|---|---|
| `GEO` geographic, `MAP` of a projection, `DIG` of a digitizing table | 3 |
| horizontal unit, such as `SEC` or `M` | 3 |
| horizontal step | 5 |
| datum, ellipsoid | 3, 3 |
| vertical unit; spaces if there are no heights | 3 |
| vertical step | 5 |
| zero level of heights, zero level of soundings | 4, 4 |
| latitude and longitude of the origin | 9, 10 |
| x, y and z of the origin | 10 each |
| south, west, north and east edge | 9, 10, 9, 10 |
| number of features, points, lines, areas, segments | 6 each |
| unused | 40 |

Latitudes are written `DDMMSSSSH` and longitudes `DDDMMSSSSH`, with hundredths of seconds and the letter of the hemisphere.

`DSRG` has a count of 3 digits and then 51 characters for each control point: number 6, latitude 9, longitude 10, height 8, and x, y and z of 6 each. The accuracy group has its name of 4 letters and a count of 2 digits. Each part of the map then has four accuracies of 4 digits, a count of 2 digits, and that many pairs of latitude and longitude.

**FEA: features**

| Length | Contents |
|---|---|
| 6 | number of the feature |
| 1 | `P` point, `L` line, `A` area |
| 2 | number of blocks in the head, normally 4 |
| 40 each | the blocks |
| 3 | number of segments |
| 1 + 6 each | direction and number of a segment |

The directions `F`, `R`, `D`, `E`, `I` and `J` mean the same as in [Standard Linear Format](../s/standard-linear-format.md).

| Block of the head | Fields and their lengths |
|---|---|
| 1 | source 2, its scale 8, its date 6, collection system 2, date of upkeep 6, horizontal and vertical accuracy 4 each, base product 3, secrecy 1, handling 2, portrayal 2 |
| 2 | FACS prefix 1 and code 4, reserved 1, attributes: 9 of 2, 4 of 3, 2 of 2 |
| 3 | attributes: 7 of 2, 4 of 3, 2 of 7 |
| 4 | texts of 10, 10 and 20 |
| 5, 6 | five numbers of 8 each |

FACS, the Feature Attribute Coding Scheme, is the list of codes that tell what a feature is.

**SEG: segments**

| Length | Contents |
|---|---|
| 6 | number of the segment |
| 2 | how many features use it |
| 6 + 1 each | number of such a feature, and whether it lies to the left `L`, to the right `R` or on the segment `C` |
| 5 | number of points |
| 6 + 6, or 6 + 6 + 6 each | x, y and perhaps z |

Coordinates are whole steps from the origin in the south-west and never negative.

**TXT: texts.** A length in 4 digits and the text, for people to read.

## Open questions and notes

- For geographic data the description speaks of "delta latitude and longitude". The reader takes the first number as x, the longitude, and the writer writes x first.
- A paper on [the history of S-57](https://www.transnav.eu/files/Towards_a_Universal_Hydrographic_Data_Model,468.pdf) says that the first work for that standard came out in 1987 as DX-87 and became DX-90 and S-57 in 1990. It doesn't say whether DX-87 had to do with this format.
- Laser-Scan's codes for the features stand in a file of their own, `FACS.CODES`, which was not opened.
- Still to find: its relation to DX-87

## Sources

- [Towards a Universal Hydrographic Data Model](https://www.transnav.eu/files/Towards_a_Universal_Hydrographic_Data_Model,468.pdf), on the history
- [CEDD format description](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/CONVERT/REFERENCE/CEDD_FORMAT.RNO)
- [RDDSI.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/CEDD2I/SRC/RDDSI.SRC)
- [RDREG.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/CEDD2I/SRC/RDREG.SRC)
- [RDACC.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/CEDD2I/SRC/RDACC.SRC)
- [FEATUR.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/CEDD2I/SRC/FEATUR.SRC)
- [FTRHDR.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/CEDD2I/SRC/FTRHDR.SRC)
- [SEGMNT.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/CEDD2I/SRC/SEGMNT.SRC)
- [RDTXT.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/CEDD2I/SRC/RDTXT.SRC)
