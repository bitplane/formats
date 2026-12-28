---
id: vector-product-format
name: "Vector Product Format"
also_known_as: ["VPF", "VRF", "MIL-STD-2407", "VMap", "Digital Chart of the World", "Digital Nautical Chart"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["lft", "aft", "pft", "tft", "cft"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Defense Mapping Agency"]
first_released: "<=1992"
date_basis: "sourced limit: MIL-STD-600006 of 27 April 1992, named in the [standard](https://www.download-telecharger.services.geo.ca/pub/nrcan_rncan/vector/vmap1/doc/2407_VPF.pdf)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Vector Product Format

The US military's format for digital maps. The Digital Chart of the World, VMap and the Digital Nautical Chart use it. A map is not one file but a tree of folders full of small tables. All tables have the same build: a text that describes the columns, then the rows in binary.

## How to recognise it

- A folder with the files `dht` and `lat` is a VPF database. A folder with `lht`, `grt` and `cat` in it is a library
- A table starts with a length in 4 bytes, then often `L` or `M`, a semicolon and readable text such as `Surface Drainage Area;SDR.DOC;ID=I,1,P,Row ID,-,-,-,:`

## Versions and variants

| Document | |
|---|---|
| MIL-STD-600006 | 27 April 1992 |
| MIL-STD-2407 | 28 June 1996 |

Which features, codes and tiles a map has is set by the product: DCW, VMap level 0, 1 and 2, DNC, UVMap and others.

## What opens it

| Program | What it does |
|---|---|
| [OGDI](https://github.com/libogdi/ogdi) | free library, reads it |
| [FME](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/vpf/vpf.htm) | commercial converter, reads and writes it |
| DCW2I in [VMSLAMPS](https://github.com/1SpatialGroupLtd/VMSLAMPS) | old converter for VMS from Laser-Scan's Digital Chart of the World to its own format; free source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MIL-STD-2407, Interface Standard for Vector Product Format](https://www.download-telecharger.services.geo.ca/pub/nrcan_rncan/vector/vmap1/doc/2407_VPF.pdf), US Department of Defense, 28 June 1996
- [The same with its later notices](https://everyspec.com/MIL-STD/MIL-STD-2000-2999/MIL-STD-2407_6900/)
- OGDI's table reader: [vpftable.c](https://github.com/libogdi/ogdi/blob/d0e236973bb03ad1d63d10f530903041520cf8cc/vpflib/vpftable.c), [vpfread.c](https://github.com/libogdi/ogdi/blob/d0e236973bb03ad1d63d10f530903041520cf8cc/vpflib/vpfread.c) and [vpftable.h](https://github.com/libogdi/ogdi/blob/d0e236973bb03ad1d63d10f530903041520cf8cc/vpflib/vpftable.h)
- Laser-Scan's [description of the Digital Chart of the World](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/CONVERT/REFERENCE/DCW_FORMAT.RNO) and its reader: [VPF_GENERAL.C](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/DCW2I/SRC/VPF_GENERAL.C), [VPF_READ_TABLE.C](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/DCW2I/SRC/VPF_READ_TABLE.C) and [VPF_TABLE.H](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/DCW2I/SRC/VPF_TABLE.H)

## Samples

Digital Chart of the World, edition 1, July 1992, US Defense Mapping Agency: [images of the four discs](https://archive.org/details/digital-chart-of-the-world). Some small tables from the disc of Europe and Northern Asia:

- [`DCW/BROWSE/CO/COAREA.AFT`](https://archive.org/download/digital-chart-of-the-world/eurnasia.iso/DCW%2FBROWSE%2FCO%2FCOAREA.AFT) (2,519 bytes)
- [`DCW/BROWSE/DN/DNLINE.LFT`](https://archive.org/download/digital-chart-of-the-world/eurnasia.iso/DCW%2FBROWSE%2FDN%2FDNLINE.LFT) (1,683 bytes)
- [`DCW/BROWSE/PP/PPPOINT.PFT`](https://archive.org/download/digital-chart-of-the-world/eurnasia.iso/DCW%2FBROWSE%2FPP%2FPPPOINT.PFT) (15,427 bytes)
- [`DCW/BROWSE/GR/GRTEXT.TFT`](https://archive.org/download/digital-chart-of-the-world/eurnasia.iso/DCW%2FBROWSE%2FGR%2FGRTEXT.TFT) (569 bytes)

## Original software

The viewer of the US agency NIMA, VPFVIEW 2.1, for the PC. It stands on the [page about VMap programs](https://mapability.com/info/vmap0_soft.php) of Mapability.

- [`vpfv2132.exe`](https://www.mapability.com/download/nima_muse/vpfv2132.exe) (1,877,141 bytes)
- [`vpf_view.zip`](https://www.mapability.com/download/nima_muse/vpf_view.zip) (8,710,060 bytes)
- [`NIMAMUSE213.exe`](https://www.mapability.com/download/nima_muse/NIMAMUSE213.exe) (6,492,477 bytes), NIMA MUSE 2.1
- [guide to VPFVIEW](https://www.mapability.com/download/nima_muse/VFPView.pdf), June 1996, PDF

## Related formats

- [S-57 (electronic navigational chart)](../s/s-57.md), the civil format for sea charts
- [ADRG](../a/adrg.md), scanned maps from the same agency

## Technical specification

### Folders

| Level | Files |
|---|---|
| Database | `dht` head, `lat` list of the libraries with their borders in degrees |
| Library | `lht` head, `grt` coordinate system, `cat` list of the coverages; folders `libref` (overview) and `tileref` (tiles) |
| Coverage | `fcs` how the tables belong together; feature tables; shapes, or one folder for each tile with the shapes |

A coverage is one theme, such as roads. Its level of topology is in `cat`:

| Level | |
|---|---|
| 0 | loose lines and points |
| 1 | lines know their end nodes and neighbours |
| 2 | the same, and lines cross only at nodes |
| 3 | also areas that fill the whole map |

### Head of a table

| Offset | Size | |
|---|---|---|
| 0 | 4 | length of the text after this field |
| 4 | 1 | `L`: lowest byte first, `M`: highest byte first. May be missing; then lowest first |
| | 1 | `;` |
| | | description of the table, up to 80 characters, `;` |
| | | name of a file with remarks or `-`, `;` |
| | | the columns |
| | 1 | `;` |

Every column is

`name=type,count,key,description,value table,index,remarks file,:`

- The count is the number of values, for text the number of characters. `*` means that it varies
- The key is `P` (main key), `U` (unique) or `N`. The older reader for the DCW also names `F` (key of another table)
- `-` stands for nothing. Empty parts at the end may be left out
- The first column is always `ID`, the number of the row

The rows start at offset 4 + length. They have no gaps.

### Types

| Type | Bytes | |
|---|---|---|
| T | n | ASCII text |
| L, N, M | n | text in Latin-1, ISO 6937, ISO 10646 |
| S | 2 | whole number |
| I | 4 | whole number |
| F | 4 | floating point |
| R | 8 | floating point |
| C | 8n | pairs of x and y as F |
| B | 16n | pairs as R |
| Z | 12n | x, y, z as F |
| Y | 24n | x, y, z as R |
| D | 20 | date and time as text |
| K | 1–13 | reference across tiles, see below |
| X | 0 | nothing |

A column with `*` has a count of 4 bytes in front of its data: characters for text, points for coordinates. "No value" is NaN for F and R. For S and I the standard sets only the highest bit, the lowest negative number (−32768, −2147483648). Both readers use the number after it (−32767, −2147483647), so a program should know both.

Type K has a first byte with four fields of 2 bits, the highest first. They give the size of the numbers that follow: 0 none, 1 one byte, 2 two bytes, 3 four bytes. The numbers are the row in this tile, the number of the other tile, and the row in the other tile. The fourth field isn't used.

### Index for rows of varying length

If a table has a column with `*` or K, a second file gives the place of each row. Its name is the same, with the last letter changed to `x` (`road.lft`, `road.lfx`; `edg`, `edx`). Only `fcs` has `fcz`.

| Offset | Size | |
|---|---|---|
| 0 | 4 | number of rows |
| 4 | 4 | length of the table's head |
| 8 | 8 each | offset of the row in the table, its length |

### Shapes

| Table | Columns |
|---|---|
| `end` loose nodes | ID, area it lies in, FIRST_EDGE (empty), COORDINATE |
| `cnd` nodes at line ends | ID, CONTAINING_FACE (empty), FIRST_EDGE, COORDINATE |
| `edg` lines | ID, START_NODE, END_NODE, RIGHT_FACE, LEFT_FACE, RIGHT_EDGE, LEFT_EDGE, COORDINATES |
| `fac` areas | ID, RING_PTR |
| `rng` rings | ID, FACE_ID, START_EDGE |
| `txt` texts | ID, STRING, SHAPE_LINE |

- A line includes the points of its nodes
- Area 1 is the space around everything
- `RING_PTR` is the first row of the area in `rng`, its outer ring. Rows with the same `FACE_ID` after it are holes
- To follow the outer ring, start with `START_EDGE` and go clockwise, from each line to the next by `RIGHT_EDGE` (area on the right) or `LEFT_EDGE` (area on the left)
- `RIGHT_EDGE` is the first line counter-clockwise around the end node, `LEFT_EDGE` the first around the start node
- A text with one point starts there at its lower left. With two, the second is the lower right. More make a curve for the text to follow

### Features

The things on the map: `.pft` points, `.lft` lines, `.aft` areas, `.tft` texts, `.cft` groups. A row has the attributes and the number of its shape (`EDG_ID`, `FAC_ID`, `END_ID`, `CND_ID`, `TXT_ID`), with `TILE_ID` if there are tiles. If a feature has several shapes, a join table (`.ljt`, `.ajt`, …) stands between them.

`fcs` has a row for each step: FEATURE_CLASS, TABLE1, TABLE1_KEY, TABLE2, TABLE2_KEY. In the Digital Chart of the World the two keys are called FOREIGN_KEY and PRIMARY_KEY.

The meaning of codes in the columns is in `int.vdt` (numbers) and `char.vdt` (texts).

### Digital Chart of the World

The rules for this product are in the document MIL-D-89009. There are four CD-ROMs, each with one library at 1:1,000,000: `EURNASIA`, `NOAMER`, `SASAUS` and `SOAMAFR`. Each disc also has `BROWSE`, an overview at 1:31,000,000 without tiles.

A coverage has a name of two letters:

| Name | |
|---|---|
| AE | air traffic |
| CL | landmarks |
| DQ | quality of the data |
| DN, DS | rivers and lakes, supplement |
| HY, HS | heights, supplement |
| LC | land cover |
| OF | things in the sea |
| PH | natural forms of the land |
| PO | states and oceans |
| PP | towns |
| RD, RR | roads, railways |
| TS | structures for traffic |
| UT | utilities |
| VG | plants, only in NOAMER |

The feature tables have the name of the coverage and the kind: `POAREA.AFT`, `POLINE.LFT`, `POPOINT.PFT`, `POTEXT.TFT`.

A tile is 5 × 5 degrees. Its name comes from GEOREF: two letters for a square of 15 degrees, then two digits for the place in that square. First letter: `A` to `Z` without I and O from 180° west to the east. Second letter: `A` to `M` without I from the south pole to the north. First digit 1–3 from west to east, second 1–3 from south to north. `AA11` has its south-west corner at 180° west and 90° south, `NG11` at 0°, 0°. Each letter and digit is a folder of its own, but the digits stand together: `DCW/SASAUS/PO/W/F/33/EDG`.

Laser-Scan met two things in real data. Some lines have the same area on both sides. And a hole can also be part of the outer ring, so that a careless program draws it twice.

### Files that only speed things up

- `ebr`, `fbr`: smallest box around each line or area
- `esi`, `fsi`, `nsi`, `csi`, `tsi`: search trees by place
- `.lti`, `.ati`, `.pti` and others: search lists for a column. Their head is 60 bytes long

## Open questions and notes

- The standard and OGDI's reader agree on the head, the order of bytes, the types, the K type and the index file. OGDI's table reader doesn't know the text types N and M
- Laser-Scan's text says that the first letter of a tile is the latitude. Its own examples show that it is the longitude
- The reader of Laser-Scan isn't a separate witness: its library was written by ESRI, which according to Laser-Scan designed the format, and OGDI's has the same functions
- In the scan of the standard, some tables are hard to read. The build of the K type was read from the picture of the page
- The search trees and lists aren't described in full here. The standard gives their layout

## Sources

- [MIL-STD-2407, Interface Standard for Vector Product Format](https://www.download-telecharger.services.geo.ca/pub/nrcan_rncan/vector/vmap1/doc/2407_VPF.pdf)
- [The same with its later notices](https://everyspec.com/MIL-STD/MIL-STD-2000-2999/MIL-STD-2407_6900/)
- [vpftable.c](https://github.com/libogdi/ogdi/blob/d0e236973bb03ad1d63d10f530903041520cf8cc/vpflib/vpftable.c)
- [vpfread.c](https://github.com/libogdi/ogdi/blob/d0e236973bb03ad1d63d10f530903041520cf8cc/vpflib/vpfread.c)
- [vpftable.h](https://github.com/libogdi/ogdi/blob/d0e236973bb03ad1d63d10f530903041520cf8cc/vpflib/vpftable.h)
- [DCW_FORMAT.RNO](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/CONVERT/REFERENCE/DCW_FORMAT.RNO)
- [VPF_GENERAL.C](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/DCW2I/SRC/VPF_GENERAL.C)
- [VPF_READ_TABLE.C](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/DCW2I/SRC/VPF_READ_TABLE.C)
- [VPF_TABLE.H](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/DCW2I/SRC/VPF_TABLE.H)
