---
id: sysscan-tdst
name: "SysScan DST text form (TDST)"
also_known_as: ["TDST", "GINIS DST"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["tdst"]
mime_types: []
platforms: []
developers: ["SysScan"]
first_released: "<=1988"
date_basis: "sourced limit: Laser-Scan's description names SysScan's manual of August 1988"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["documentation", "specification", "second reader", "platform"]
---

# SysScan DST text form (TDST)

The text form in which GINIS, a mapping system of the company SysScan, gives its maps to other programs. SysScan has no name for it; Laser-Scan called it TDST. A file has a sheet, its layers in a tree, and in each layer lines, arcs, texts and symbols.

## How to recognise it

A text file whose first line is the word `MASTER` with spaces after it. Lines with only `EOS`, `LOGIC`, `POLYGON`, `ARC`, `TEXT` or `POINT` follow further down.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [TDST2I](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/TDST2I/SRC/DSTCONV.SRC) (Fortran, VAX/VMS) | reads it into Laser-Scan's own format |
| [I2TDST](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/I2TDST/SRC/DOCONV.SRC) (Fortran, VAX/VMS) | writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TDST format description](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/CONVERT/REFERENCE/TDST_FORMAT.RNO) by Laser-Scan
- The description names SysScan's own manual, "GINIS I/O", Reference Manual RM-025, Release 4.1 (August 1988). It was not found.

## Samples

Two files stand next to the source of the writer: [SYSSCAN_FINAL.TDST](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/I2TDST/DATA/SYSSCAN_FINAL.TDST) and [TDST.TDST](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/I2TDST/DATA/TDST.TDST). They were not opened.

## Original software

GINIS by SysScan. Its program UNLDST writes the text form and LOADST reads it.

## Related formats

- [Laser-Scan IFF](../l/laser-scan-iff.md) is the format on the other side of the two converters.

## Technical specification

From Laser-Scan's description, writer and reader. The numbers stand in columns, given here as in Fortran: `4I5` is four whole numbers of 5 characters, `F16.4` is a number of 16 characters with 4 decimals. A name has 10 characters.

**Frame**

| Line | Contents |
|---|---|
| `MASTER` | the sheet follows |
| name and number (`I11`) | of the sheet |
| x and y of the lower left, x and y of the upper right corner (`4F16.4`) | |
| `EOS` | end of the sheet's head |
| `LOGIC` | a layer follows |
| name, number, name, number | of the layer and of the one above it |
| elements | |
| `EOS` | end of the layer; the next `LOGIC` can follow |
| `EOI` | end of the file. Only in the source, not in the description |

**Elements.** Each begins with a line that has its word. Then comes the number of further layers it belongs to (`I5`) and their names and numbers, one per line, and the number of objects it belongs to (`I5`) and their names. The reader also takes files in which these two counts are missing.

| Word | Lines after that |
|---|---|
| `POLYGON` | number of points, colour, thickness, line type (`4I5`) and height (`F16.4`). Then the points, two on a line (`4F16.4`). At most 70 |
| `ARC` | colour, thickness, line type (`3I5`) and height. Then centre x and y, radius, start angle and size of the angle (`5F16.4`) |
| `TEXT` | colour, size, slant, underline, number of lines (`5I5`), x, y and angle (`3F16.4`). Then for each line its length (`I5`), and on a line of its own the text. At most 5 lines of 40 characters |
| `POINT` | symbol number and colour (`2I5`), x, y, height and angle (`4F16.4`) |

Angles are in degrees from the x axis, anticlockwise. An arc with a negative size runs clockwise, and 360 makes a full circle. Thickness is in pixels. The size of a text is in steps of 1.1 mm, and its place is the lower left corner of the first line.

**`AREA`, `OBJECT` and `MULTIPOINT`.** The description says these three and `GEOLINK` are not converted. The reader has code for the first three all the same:

- `AREA` has a line with x, y, angle and size for a text, a line with a number (its area in the source's comment) and a name, and a line with the number of parts and of islands. Each part begins with its kind, 0 for a chain of points and 1 for an arc, and the number of its island.
- `OBJECT` has the same line for a text, a line with a name, and the number of parts. Each part begins with its kind: chain (0), arc (1), text (2), point (3), or several points (4).
- `MULTIPOINT` has the number of points, a symbol, a colour and a height, and then x, y and angle of each point.

In these two the line with the number of points of a chain seems to hold the first two points as well, since the reader expects only the rest of them on the lines after it.

`GEOLINK` is not described.

## Open questions and notes

- The reader puts the later lines of a text at a distance of its own choice, so the distance is not in the file.
- No second reader was found by a web search. There DST mostly means the embroidery format of Tajima, which has nothing to do with this one.
- Still to find: SysScan's own manual
- Still to find: the binary DST form

## Sources

- [TDST format description](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/CONVERT/REFERENCE/TDST_FORMAT.RNO)
