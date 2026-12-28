---
id: moss-genio
name: "MOSS GENIO"
also_known_as: ["GENIO", "General Input and Output"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["crd", "inp", "mos"]
mime_types: []
platforms: []
developers: ["Moss Systems"]
first_released: "<=1986"
date_basis: "sourced limit: date in the source of Laser-Scan's writer; it follows a MOSS document that was first published in 1975 and revised in 1981"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["documentation", "specification", "software that opens it"]
---

# MOSS GENIO

Text format for lines in space from the program MOSS. Road builders still use it: road design programs write it, and surveying programs read it. MOSS and GENIO were trade marks of Moss Systems Limited. A model is made of named strings, and each string is a row of points. The name comes from GENIO, the command of MOSS for "general input and output".

## How to recognise it

Lines of 80 characters. The first line starts with `GENIO`, followed by the name of the model. The next one normally starts with `080`. The last two lines are `999` and `FINISH`.

## Versions and variants

GENIO has several numbered options for different kinds of data. Only 080, the general one for strings with any number of values for each point, is described here. For roads, Trimble's program works with strings of 3, 5, 6 and 12 values. The one with 6 is the axis of the road, and 12d Model writes it with the option 77.

## What opens it

| Program | What it does |
|---|---|
| [Trimble Access](https://help.fieldsystems.trimble.com/trimble-access/latest/en/genioroad-define.htm) (closed) | Its part for roads shows the strings of a file and makes a road from them. |
| TopSURV (closed) | imports and exports points as MOSS GENIO |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [I2MOSS format description](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/CONVERT/REFERENCE/MOSS_FORMAT.RNO), Laser-Scan, about the part of GENIO that its converter writes
- [GENIO roads](https://help.fieldsystems.trimble.com/trimble-access/latest/en/genioroad-intro.htm), help of Trimble Access, with the endings
- [To export GENIO files from 12d Model](https://help.fieldsystems.trimble.com/trimble-access/latest/en/genioroad-export-from-12dmodel.htm), Trimble
- The converter itself: [IFFBDY.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/I2MOSS/SRC/IFFBDY.SRC) (head and end lines) and [MOSCOD.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/I2MOSS/SRC/MOSCOD.SRC) (points)
- [TopSURV Reference Manual](https://archive.org/details/manualzilla-id-5908989), whose appendix (page A-15) shows an example of a file
- [Manual of the GTS-700](https://archive.org/details/manualzilla-id-6274204), a surveying instrument that saves points as MOSS GENIO, in Spanish. It names the owner of the trade marks

## Samples

- [TRAIN.MOSS](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/I2MOSS/SRC/TRAIN.MOSS) and [TEST_ZS.MOSS](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/I2MOSS/SRC/TEST_ZS.MOSS), test files in the source code of the converter. Not opened for this page.

## Original software

MOSS. According to Trimble, Bentley MXROAD and 12d Model write the format too. The converter I2MOSS of Laser-Scan's LAMPS wrote the format from [Laser-Scan IFF](../l/laser-scan-iff.md) maps.

## Related formats

- [Laser-Scan IFF](../l/laser-scan-iff.md) is the format it was made from.

## Technical specification

As written by the converter. A file is a set of cards: ASCII lines of 80 characters, filled up with blanks. On tape they stand in blocks of up to 8000 characters without line ends.

**First line:** `GENIO` in columns 1 to 5, the name of the model from column 9 on, up to 40 characters.

**Head of a string**

| Columns | Content |
|---|---|
| 1-3 | `080` |
| 4-7 | label of the string, four characters, which says what the line is |
| 8-15 | a second label. The converter leaves it blank |
| 16-23 | height of the whole string, for strings with two values for each point |
| 24-33, 34-43 | offset that is to be added to all points |
| 44-51 | number of values for each point: 2.0 or 3.0 |
| 52-61, 62-71 | the pair of numbers that ends the string, normally 0.0 and 0.0 |

**Points.** The lines after it hold numbers of 10 characters with 3 digits after the point, without blanks between them: three points with X and Y in a line, or two points with X, Y and Z. The string ends with a point whose X and Y are the end pair from the head. The converter writes the same number for Z too.

**End:** a line `999`, then a line `FINISH`.

## Open questions and notes

- The description says that the offset is first northing, then easting, and the end pair the other way round. The converter writes the X offset of the map first, that is the easting. One of the two must be wrong, and no file was compared.
- A string that passes through the end pair needs another pair, for example 9999.999 twice.
- With an offset, no coordinate may be negative.
- Still to find: the platforms from a source
- Still to find: the MOSS document itself
- Still to find: the other options of GENIO

## Sources

- [I2MOSS format description](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/CONVERT/REFERENCE/MOSS_FORMAT.RNO)
- [IFFBDY.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/I2MOSS/SRC/IFFBDY.SRC)
- [MOSCOD.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/I2MOSS/SRC/MOSCOD.SRC)
- [GENIO roads](https://help.fieldsystems.trimble.com/trimble-access/latest/en/genioroad-intro.htm)
- [To define a GENIO road](https://help.fieldsystems.trimble.com/trimble-access/latest/en/genioroad-define.htm)
- [To export GENIO files from 12d Model](https://help.fieldsystems.trimble.com/trimble-access/latest/en/genioroad-export-from-12dmodel.htm)
- [TopSURV Reference Manual](https://archive.org/details/manualzilla-id-5908989)
- [Manual of the GTS-700](https://archive.org/details/manualzilla-id-6274204)
