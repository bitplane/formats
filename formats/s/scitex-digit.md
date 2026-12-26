---
id: scitex-digit
name: "Scitex DIGIT"
also_known_as: []
kinds: ["vector"]
extensions: []
mime_types: []
platforms: ["Scitex workstations"]
developers: ["Scitex"]
first_released: "<=1991"
date_basis: "sourced limit: Laser-Scan's writer for the format is from November 1991"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["documentation", "samples", "software that opens it"]
---

# Scitex DIGIT

Lines for the map-making systems of Scitex, on magnetic tape. The file is a row of 16-bit numbers: positive ones are coordinates, negative ones are commands that set width, colour and other properties of the lines that follow.

## How to recognise it

The first two bytes are 01h 36h (the number 310), and the fifth number is 9.

## Versions and variants

None recorded.

## What opens it

No reader was found. A program that writes it is known:

| Program | What it does |
|---|---|
| [I2DIGIT](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/I2DIGIT/SRC/PROCESS.F) (Fortran, VAX/VMS) | writes it from Laser-Scan's own format |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The Scitex DIGIT format](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/CONVERT/REFERENCE/DIGIT_FORMAT.RNO), a description by Laser-Scan with an example printed as numbers
- Source of the writer: [CODES.CMN](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/I2DIGIT/SRC/CODES.CMN) (the codes), [WRITE_NEW_FEATURE.F](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/I2DIGIT/SRC/WRITE_NEW_FEATURE.F), [WRITE_PARTITION_HEADER.F](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/I2DIGIT/SRC/WRITE_PARTITION_HEADER.F), [WRITE_SECTOR_HEADER.F](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/I2DIGIT/SRC/WRITE_SECTOR_HEADER.F)

## Samples

None recorded yet.

## Original software

Map-making systems of Scitex. The description says their computers were made by Hewlett-Packard.

## Related formats

- [Scitex LW (Linework)](../s/scitex-lw.md) is a Scitex format for flat colours made of pixels, not lines.
- [Laser-Scan IFF](../l/laser-scan-iff.md) is the format the writer starts from.

## Technical specification

From Laser-Scan's description and writer. All numbers have 16 bits, high byte first. The file is divided into sectors of 128 numbers (256 bytes). On tape 48 sectors make one block, and the last block is filled with zeros.

**Head: the first sector**

| Number, from 1 | Meaning |
|---|---|
| 1 | 310 |
| 2 | sectors in the file |
| 3 | sectors in the head, normally 1. More are needed for more than 15 partitions |
| 4 | number of partitions |
| 5 | 9, the place of the first partition's entry |
| 6 to 8 | 0 |
| 9 to 128 | 15 entries of 8 numbers |

An entry is a name of 10 characters filled with spaces, the first sector (the head is sector 0), the number of sectors, and 0.

**Partition**

| Number, from 1 | Meaning |
|---|---|
| 1 to 5 | the name again |
| 6, 7 | largest y, largest x |
| 8 | points per millimetre |
| 9, 10 | smallest y, smallest x |
| 11, 12 | largest y, largest x |
| 13 to 16 | 0 |

The lines follow directly. Coordinates come as y and then x, from 1 to 32767, and y counts from the top down.

| Code | Meaning |
|---|---|
| -32738 | a new line starts |
| -32736 | the font, 0 to 999, follows |
| -32731 | the width, 1 to 99, follows |
| -32737 | one digit follows, see below |
| -32729 to -32720 | the digits 0 to 9 |
| -32766 to -32755 | colours 1 to 12 |
| -32513 | end of the data |

Numbers after a code are written digit by digit, the highest first. The digit after -32737 means:

| Digit | Meaning |
|---|---|
| 1, 2, 3 | straight pieces, parabolic curve, cubic curve |
| 4, 9, 5 | open with straight ends, open with round ends, closed |
| 6, 7, 8 | low, normal, high priority |

Such settings stand between the start code and the first point of a line, in any order. They stay in force for all later lines until they are changed. Only "closed" must be repeated for each line. A line has no count of points: it ends where the next negative number stands.

There are no texts. A point is a line with two equal points.

## Open questions and notes

- The writer doesn't make the two points of a point equal: the second is 2 steps further in x.
- In one sentence of the description the digit 5 has the code -32736. The table, the example next to it and the source have -32724.
- The source names two more codes, for the start and the end of a height, -28672 and -32768. The writer doesn't use them and the description doesn't mention them.
- Readers were searched for by name on GitHub and in the web. None was found.

## Sources

- [The Scitex DIGIT format](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/CONVERT/REFERENCE/DIGIT_FORMAT.RNO)
- [CODES.CMN](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/I2DIGIT/SRC/CODES.CMN)
- [WRITE_NEW_FEATURE.F](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/I2DIGIT/SRC/WRITE_NEW_FEATURE.F)
- [WRITE_PARTITION_HEADER.F](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/I2DIGIT/SRC/WRITE_PARTITION_HEADER.F)
- [WRITE_SECTOR_HEADER.F](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/I2DIGIT/SRC/WRITE_SECTOR_HEADER.F)
