---
id: dfad
name: "DFAD"
also_known_as: ["Digital Feature Analysis Data", "DLMS culture data"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["lvc"]
mime_types: []
platforms: []
developers: ["U.S. Defense Mapping Agency"]
first_released: "<=1983"
date_basis: "sourced limit: [Laser-Scan's reader](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/DFAD/DFAD2I/SRC/RDMAG.SRC) is dated March 1983"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "second reader"]
---

# DFAD

DFAD (Digital Feature Analysis Data) describes what stands on the ground, for the radar pictures of flight simulators. Points, lines and areas have a height, a size and a surface material. It belongs to the Digital Landmass System (DLMS), together with the heights of the ground in [DTED](../d/dted.md).

## How to recognise it

- The data was made for magnetic tape. The first block has 27 bytes (sometimes 23), the blocks with features 2709 (sometimes 2705)
- Newer tapes have a block of 648 bytes that begins with `DSI` and one of 2700 bytes that begins with `ACC`, just as in [DTED](../d/dted.md)

## Versions and variants

| | |
|---|---|
| Change 2 | without the `DSI` and `ACC` blocks |
| Change 3 | with them |

There are levels of detail: 1, 2 and 1C. In the `DSI` block, 1C is written as `B` (edition 2) or `C` (edition 1).

## What opens it

| Program | What it does |
|---|---|
| DFAD2I and I2DFAD in [VMSLAMPS](https://github.com/1SpatialGroupLtd/VMSLAMPS) | old converters for VMS between DFAD tapes and Laser-Scan's own format, [Laser-Scan IFF](../l/laser-scan-iff.md); free source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Laser-Scan's manual: [introduction](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/DFAD/REFERENCE/INTRODUCTION.RNO), [DFAD2I](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/DFAD/REFERENCE/DFAD2I.RNO), [I2DFAD](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/DFAD/REFERENCE/I2DFAD.RNO) and [FADTINPUT](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/DFAD/REFERENCE/FADTINPUT.RNO), with the ranges of the values
- Laser-Scan's reader, with the layout in its comments: [RDMAG](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/DFAD/DFAD2I/SRC/RDMAG.SRC) (blocks and words), [HEADER](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/DFAD/DFAD2I/SRC/HEADER.SRC), [FTRHD2](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/DFAD/DFAD2I/SRC/FTRHD2.SRC) (features), [POINT](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/DFAD/DFAD2I/SRC/POINT.SRC), [RDDSI](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/DFAD/DFAD2I/SRC/RDDSI.SRC), [RDACC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/DFAD/DFAD2I/SRC/RDACC.SRC), [RDPOLY](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/DFAD/DFAD2I/SRC/RDPOLY.SRC) and [CHECK](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/LSLMAINT/DLMSLIB/SRC/CHECK.SRC) (checksum)

## Samples

None recorded yet.

## Original software

Laser-Scan's reader says that the tapes were written by a Univac 1108.

## Related formats

- [DTED](../d/dted.md), the heights that go with it. The text blocks are alike
- [Standard Linear Format](../s/standard-linear-format.md) and [Vector Product Format](../v/vector-product-format.md), other vector formats of the same agency
- [Laser-Scan IFF](../l/laser-scan-iff.md), the format that the known converters lead to

## Technical specification

### Words

Header, feature blocks and trailer are made of words of 36 bits, the size used by Univac computers. Two words fill nine bytes, highest bit first. Negative angles in the header are in ones' complement (all bits turned round); heights and coordinates have a sign bit and a plain number. Bits below are counted from 1, the highest bit of the word.

### Order of blocks

| Block | Bytes |
|---|---|
| Header | 27: six words |
| `DSI` | 648, 8-bit text; only Change 3 |
| `ACC` | 2700, 8-bit text; only Change 3 |
| Features, as many blocks as needed | 2709: 602 words |

The next map ("manuscript") follows with its own header. After the last one comes a trailer of 27 bytes and two tape marks. Maps are sorted from south to north and from west to east.

In the word blocks the last word is zero and the last but one a checksum of the words before: a sum in 36 bits, where a carry out of the top is added in again at the bottom. Blocks of 23 and 2705 bytes lack the last zero word. A tape may begin with an extra ICL label, whose first byte is A2 hex.

### Header

| Word | Bits | |
|---|---|---|
| 1 | 1–6 | 0 |
| | 7–9 | kind of map: 1 culture, 2 landscape |
| | 10–12 | level: 0 = level 1, 7 = level 2 |
| | 13–26 | number of the world aeronautical chart |
| | 27–31 | cell in it, 1–25 |
| | 32–36 | cell in that, 1–16 |
| 2 | all | latitude of the origin, tenths of a second of arc |
| 3 | all | longitude of the origin |
| 4 | 1–18, 19–36 | about how far it reaches in latitude and longitude, tenths of a second |
| 5 | | checksum |
| 6 | | 0 |

In the trailer, the highest six bits of words 1 to 4 are set and all others are 0.

### Feature

Features follow each other without gaps and can go on in the next block. Each has two words, then its points. First word:

| Bits | |
|---|---|
| 1–14 | number of the feature (FAC) |
| 15–16 | 0 point, 1 line, 2 area, 3 filling: skip the rest of the block |
| 17–26 | height, sign and 9 bits, in units of 2 metres |
| 27–36 | what it is: the feature identification (FID), for example 902 |

Second word: bits 1–5 are the surface material. The rest differs:

| | Point | Line | Area |
|---|---|---|---|
| | 6–11 direction, 0–31; 63 = the same from all sides | 6–7 directivity, 1–3 | 6–9 density of features |
| | 12–18 length or radius | 8–14 width | 10–13 trees, 0–10 |
| | 19–25 width | 15–23 not used | 14–17 roofs, 0–10 |
| | | | 18–23 not used |
| Number of points | 26–36 | 24–36 | 24–36 |

Trees and roofs are given as a share of the area that they cover. The range suggests steps of 10 %.

Each point is one word: bits 1–18 latitude, 19–36 longitude, as distance from the origin in tenths of a second. The highest bit of the latitude is no minus sign here: it marks a point where the feature runs over the edge of the map.

The first feature is the outline of the map.

### DSI block

| Characters | |
|---|---|
| 1–3 | `DSI` |
| 4 | secrecy |
| 7–33 | handling |
| 60–63, 64 | name of the series, level |
| 65–79 | reference of the map |
| 88–89 | edition |
| 90 | version of the matching with the neighbours |
| 91–94, 95–98 | dates of maintenance and of the matching, year and month |
| 99–102 | what was done |
| 103–110 | who made it |
| 127–135, 136–137, 138–141 | number, change and date of the product's rules |
| 142–144, 145–149 | vertical and horizontal datum |
| 150–159 | system used for digitising |
| 160–163 | date of the compilation |
| 186–204 | origin |
| 205–223 | south-west corner |
| 224–242 | north-east corner |

Characters not named are kept free. A place is a latitude like `515900.0N` and a longitude like `0000100.0W`: degrees, minutes, seconds with one decimal, hemisphere.

### ACC block

| Characters | |
|---|---|
| 1–3 | `ACC` |
| 4–7 | horizontal accuracy, absolute |
| 12–15 | horizontal accuracy, relative |
| 20–23 | vertical accuracy |
| 56–57 | number of parts with an accuracy of their own, up to 9 |
| from 58 | 284 characters for each part |

A value can be `NA`. A part has: 4 characters absolute and 4 relative accuracy, each with 4 blanks after it, the number of corners in 2 characters (3 to 14), then room for 14 places of 19 characters.

## Open questions and notes

- The layout comes from Laser-Scan's programs alone. The specification of the Defense Mapping Agency wasn't seen
- The lists of codes for surface materials (1 to 13) and features aren't in these sources. Neither is the exact meaning of the directions
- Laser-Scan's comment calls bit 1 the "rightmost", but its code takes the highest bit
- A [list of formats](http://www.leestudio.net/Network/format.htm) gives the ending `.lvc` for DFAD. Where that comes from was not found.

## Sources

- [introduction](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/DFAD/REFERENCE/INTRODUCTION.RNO)
- [DFAD2I](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/DFAD/REFERENCE/DFAD2I.RNO)
- [I2DFAD](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/DFAD/REFERENCE/I2DFAD.RNO)
- [FADTINPUT](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/DFAD/REFERENCE/FADTINPUT.RNO)
- [RDMAG](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/DFAD/DFAD2I/SRC/RDMAG.SRC)
- [HEADER](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/DFAD/DFAD2I/SRC/HEADER.SRC)
- [FTRHD2](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/DFAD/DFAD2I/SRC/FTRHD2.SRC)
- [POINT](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/DFAD/DFAD2I/SRC/POINT.SRC)
- [RDDSI](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/DFAD/DFAD2I/SRC/RDDSI.SRC)
- [RDACC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/DFAD/DFAD2I/SRC/RDACC.SRC)
- [RDPOLY](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/DFAD/DFAD2I/SRC/RDPOLY.SRC)
- [CHECK](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/LSLMAINT/DLMSLIB/SRC/CHECK.SRC)
