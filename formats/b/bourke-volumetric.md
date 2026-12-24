---
id: bourke-volumetric
name: "Paul Bourke's volumetric data format"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: ["Paul Bourke"]
first_released: "1994"
date_basis: "date on the page"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["samples", "software that opens it", "extension"]
---

# Paul Bourke's volumetric data format

A simple volume format that Paul Bourke used for his own rendering programs: five lines of text, then raw voxels.

## How to recognise it

- No signature. The first line is a free comment; four lines of numbers follow.

## Versions and variants

None recorded.

## What opens it

No program for current systems was found.

## Documentation

- [Volume data format](https://paulbourke.net/dataformats/volumetric/), Paul Bourke's description of March 1994, changed in September 2000

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Space Volume Type 1 (mdvol)](../m/mdvol.md): another small volume format described on the same site

## Technical specification

Each header line ends with the byte 0x0A.

| Line | Content |
| --- | --- |
| 1 | Comment |
| 2 | Number of cells in x, y, z |
| 3 | Size of a cell in x, y, z |
| 4 | Position of the lower corner, x, y, z |
| 5 | Data type and byte order (0 big-endian, 1 little-endian) |

The data type is the number of bits: 1, 2 or 4 for a few classes, 8 for unsigned bytes, 16 and 32 for signed integers. The voxels follow at once, without compression. x changes fastest, then y, then z.

## Open questions and notes

- The order of the cells within a byte, for 1, 2 and 4 bits, isn't stated.
- The page's list says "two byes per cell" for type 2, but means bits: it allows four levels.

## Sources

- [Volume data format](https://paulbourke.net/dataformats/volumetric/)
