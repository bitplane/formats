---
id: pc-mapdata
name: "MapData (PC)"
also_known_as: ["MapData"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["map"]
mime_types: []
platforms: []
developers: []
first_released: "<=1990"
date_basis: "sourced limit: Laser-Scan's reader for the format was first written in 1990"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["developer", "samples", "second reader"]
---

# MapData (PC)

A very simple text format for road maps, from a mapping system for the PC called MapData. It holds lines and points, each with one code and one text. A flag at each point tells which road passes over the other where two cross.

## How to recognise it

A text file. The first two lines are empty and the third has three numbers, four `*` and one more number. Then the words `SEGMENT` and `CODE` begin lines again and again. The converter's usual name ending is `.MAP`, which many other formats have too.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [MAPDATA2I](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/MAPDATA2I/SRC/PROCESS_LINE.F) (Fortran, VAX/VMS) | reads it into Laser-Scan's own format |
| [I2MAPDATA](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/I2MAPDATA/SRC/PROCESS.F) (Fortran, VAX/VMS) | writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MapData format description](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/CONVERT/REFERENCE/MAPDATA_FORMAT.RNO) by Laser-Scan, and the manual of [MAPDATA2I](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/CONVERT/REFERENCE/MAPDATA_MAPDATA2I.RNO)

## Samples

None recorded yet.

## Original software

The MapData system for the PC. Its maker isn't named.

## Related formats

- [Laser-Scan IFF](../l/laser-scan-iff.md) is the format on the other side of the two converters.

## Technical specification

From Laser-Scan's description and converters.

```


  400.000  300.000  0.01000000  * * * * 1.000000
SEGMENT 1  **  Attribute string  **
CODE 20.1
495.940 145.820 0.000 C H
495.720 145.790 0.000 C H
495.520 145.800 0.000 H
495.310 146.280 0.000
```

The first two numbers of the third line are probably the width and height of the map. The meaning of the others isn't known.

| Line | Contents |
|---|---|
| `SEGMENT` | a number, then a text between two pairs of `*`, with two spaces on either side. The text may be missing |
| `CODE` | the kind of feature, 1.1 to 127.127 |
| points | x, y and height in kilometres, then the flags |

The code is two whole numbers with a full stop between them, not a decimal number: 56.20 is not the same as 56.2.

| Flag | Meaning |
|---|---|
| `C` | the point is on a curve. The curve starts at the point before the first `C`. A single `C` with none next to it is drawn straight |
| `H` | from this point to the next the line passes over others |
| `L` | from this point to the next it passes under others |

Without `H` or `L` that piece has normal rank. A feature with a single point is a symbol. The writer stores a symbol that is turned as two points, the second in the direction of the turn. There is no other place for texts and no mark for the end of the file.

## Open questions and notes

- No second reader was found by a web search.

## Sources

- [MapData format description](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/CONVERT/REFERENCE/MAPDATA_FORMAT.RNO)
- [MAPDATA2I](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/CONVERT/REFERENCE/MAPDATA_MAPDATA2I.RNO)
