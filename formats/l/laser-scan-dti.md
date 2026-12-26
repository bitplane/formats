---
id: laser-scan-dti
name: "Laser-Scan DTI"
also_known_as: ["Digital Terrain Image", "LAMPS DTI"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["dti"]
mime_types: []
platforms: ["VMS"]
developers: ["Laser-Scan"]
first_released: "<=1985"
date_basis: "sourced limit: the maker's format description says that most files made since 1985 use the newest header"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "specification"]
---

# Laser-Scan DTI

A grid of numbers for a piece of land, usually heights, from the British company Laser-Scan. It was the grid format of LAMPS, a system for making maps on VAX computers, and its later product LAMPS2 reads and writes it too. A bit form holds yes-or-no maps, such as what can be seen from a point.

## How to recognise it

The first four bytes are one of five marks: `LSLA`, `ALVY`, `MIKE`, `UHL1` or `TED4`. The bytes `UHL1` alone aren't enough, because a [DTED](../d/dted.md) file on disk can begin with them too.

## Versions and variants

| Mark | Origin |
|---|---|
| `LSLA` | Laser-Scan's own header, with the order of the data and room for a map projection. Most files since 1985 |
| `ALVY` | the ALVEY project; old |
| `MIKE` | the terrain program PANACEA; old |
| `UHL1` | made from a [DTED](../d/dted.md) tape of the older kind (Change 2) |
| `TED4` | made from a [DTED](../d/dted.md) tape of the newer kind (Change 3 or 4) |

The library still reads `MIKE` and `ALVY` files, but no longer makes them.

## What opens it

Nothing found besides the maker's own programs.

## Documentation

- [LAMPS DTI File Specification](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/MATRIX/REFERENCE/DTI_FORMAT.TXT), the maker's description of the five headers and of the data, 1996
- [DTILIB](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/MATRIX/REFERENCE/DTILIB.RNO), the manual of the library for programmers
- The maker's library itself: [DTIPAR.PAR](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MATRIX/DTILIB/SRC/DTIPAR.PAR) (positions and codes), [DTI_READ_HEADER.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MATRIX/DTILIB/SRC/DTI_READ_HEADER.SRC), [DTI_READ_PROJ_REC.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MATRIX/DTILIB/SRC/DTI_READ_PROJ_REC.SRC) and [DTIPROJ.CMN](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MATRIX/DTILIB/SRC/DTIPROJ.CMN) (map projection), [DTI_READ_BIT_DATA.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MATRIX/DTILIB/SRC/DTI_READ_BIT_DATA.SRC), [DTI_CREATE.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MATRIX/DTILIB/SRC/DTI_CREATE.SRC)

## Samples

None recorded yet.

## Original software

The MATRIX package of LAMPS (Laser-Scan Automated Map Production System) for VAX/VMS. It has programs that turn a DTI file into text, into [DTED](../d/dted.md) and into [USGS ASCII DEM](../u/usgs-ascii-dem.md). The [source code](https://github.com/1SpatialGroupLtd/VMSLAMPS) was released in 2024.

## Related formats

- [Laser-Scan IFF](../l/laser-scan-iff.md) holds the lines, areas and texts of the same system.
- [DTED](../d/dted.md) is where two of the five headers come from.

## Technical specification

From the maker's description and library. Whole numbers are stored as the VAX has them, low byte first. The source declares the other numbers as REAL*4 and REAL*8, so they are most likely VAX floating point numbers and not IEEE ones. No file was looked at to confirm this.

**Header `LSLA`, `ALVY`, `MIKE` and `TED4`**

| Offset | Size | Field |
|---|---|---|
| 0 | 4 | mark |
| 4 | 2 | number of columns (west to east) |
| 6 | 2 | number of values in a column (south to north) |
| 8 | 4 | distance between columns, real |
| 12 | 4 | distance between values in a column, real |
| 16, 18 | 2 each | lowest and highest value, for data of bytes or words |
| 20, 24 | 4 each | lowest and highest value, for longs or reals |
| 28 | 2 | kind of data. In `LSLA` only byte 28 |
| 29 | 1 | only `LSLA`: order of the data |
| 30 | 2 | only `LSLA` and `ALVY`: where the data start, counted from the start of the file |

In `MIKE` files the data start at 256. `TED4` files have two records of the tape, DSI (648 bytes) at 236 and ACC (2700 bytes) at 884, and the data at 3584. The shortest `LSLA` header has 32 bytes.

**Header `UHL1`**

| Offset | Size | Field |
|---|---|---|
| 0 | 4 | `UHL1` |
| 4 | 76 | rest of the UHL record of the tape, as characters |
| 80, 82 | 2 each | number of columns, values in a column |
| 84, 88 | 4 each | distances, as above |
| 92, 94 | 2 each | lowest and highest value, for bytes or words |
| 96, 100 | 4 each | lowest and highest value, for longs or reals |
| 104 | 2 | kind of data |
| 256 | | data |

**Kinds of data**

| Code | Values | "No value" |
|---|---|---|
| 1 | bytes | 0 |
| 2 | words, signed, 16 bits | -32767 |
| 3 | longs, signed, 32 bits | 80000000h |
| 4 | reals, 32 bits | -1.0E-38 |
| 5 | bits | |

The library takes any other code as 2.

**Data.** The values stand column by column from west to east, and in each column from south to north. So the first value is the south-west corner and the last the north-east corner. There is no filling between columns. The file is filled up to whole blocks of 512 bytes.

With bits, the number of values in a column must be a multiple of 8. The lowest bit of a byte is the southernmost of its eight values.

**Order of the data.** The low four bits of byte 29 name the corner where the data start: 0 south-west, 1 north-west, 2 north-east, 3 south-east. The high four bits give the direction: 0 clockwise, 1 anticlockwise. South-west and clockwise is the normal order described above, and the library refuses to work with any other.

**Map projection.** Longer `LSLA` and `ALVY` headers can hold a record of 1600 bytes. It starts with `*DTIPROJ` and may stand anywhere from byte 32 on; the reader searches for the mark.

| Offset in the record | Size | Field |
|---|---|---|
| 8, 16 | 8 each | X and Y of the south-west value, real |
| 24, 28 | 4 each | distance in X and Y, real |
| 32 | 4 | unit |
| 36 | 4 | ellipsoid |
| 40, 48 | 8 each | own ellipsoid: longer half axis; then 0 for a ball, the shorter half axis, or the square of the eccentricity if below 1 |
| 56 | 4 | projection |
| 60 | 120 | 15 reals of 8 bytes, the parameters of the projection |

- **Units:** 0 not set, 1 feet, 2 metres, 3 seconds, 4 degrees, 5 radians, 102 millimetres on the map, 104 thousandths of an inch on the map, 110 tenths of a second.
- **Ellipsoids:** 0 Clarke 1866, 1 Clarke 1880, 2 Bessel, 3 New International 1967, 4 International 1924, 5 WGS 72, 6 Everest, 7 WGS 66, 8 GRS 1980, 9 Airy, and so on up to 22, which is WGS 84. 101 means that the file gives its own.
- **Projections:** 0 not set, 1 UTM, 2 State Plane, 3 Albers, 4 Lambert conformal conic, 5 Mercator, 6 polar stereographic, 7 polyconic, and so on up to 21, then 100 for latitude and longitude and 101 for the British National Grid. The last two have no parameters.

The full lists are in the library manual and in `DTIPROJ.CMN`.

## Open questions and notes

- Before August 1992 the library allowed 32,767 columns and values in a column, later 65,535. The two size fields are therefore best read as unsigned.
- Still to find: byte order and floating point form in files of the later Gothic products

## Sources

- [LAMPS DTI File Specification](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/MATRIX/REFERENCE/DTI_FORMAT.TXT)
- [DTILIB](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/MATRIX/REFERENCE/DTILIB.RNO)
- [DTIPAR.PAR](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MATRIX/DTILIB/SRC/DTIPAR.PAR)
- [DTI_READ_HEADER.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MATRIX/DTILIB/SRC/DTI_READ_HEADER.SRC)
- [DTI_READ_PROJ_REC.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MATRIX/DTILIB/SRC/DTI_READ_PROJ_REC.SRC)
- [DTIPROJ.CMN](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MATRIX/DTILIB/SRC/DTIPROJ.CMN)
- [DTI_READ_BIT_DATA.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MATRIX/DTILIB/SRC/DTI_READ_BIT_DATA.SRC)
- [DTI_CREATE.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MATRIX/DTILIB/SRC/DTI_CREATE.SRC)
