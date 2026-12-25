---
id: national-transfer-format
name: "National Transfer Format"
also_known_as: ["NTF", "BS 7567", "Ordnance Survey NTF"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["ntf"]
mime_types: []
platforms: []
developers: []
first_released: "1988"
date_basis: "sourced: [Wikipedia](https://en.wikipedia.org/wiki/National_Transfer_Format)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["developer", "samples"]
---

# National Transfer Format

The British format for exchanging maps, used for many years by the Ordnance Survey. Version 2.0 became British Standard 7567 in 1992. A file is a row of short lines of text in fixed columns. Points, lines, names and grids of heights each have their own kind of line.

## How to recognise it

- The first two characters are `01`, followed by the name of the giver, for example `ORDNANCE SURVEY`
- Every line ends with `0%` or `1%`

## Versions and variants

Version 1.1 came before the British Standard; changes to it were made in April 1989. The levels differ between the two:

| Level | Version 1.1 | Version 2.0 |
|---|---|---|
| 0 | raster data | |
| 1 | simple points and lines; the only attributes are height and direction | the same |
| 2 | points and lines with any number of attributes | the same |
| 3 | also how lines meet, up to whole objects | also how lines meet, in part: nodes, chains, complex features |
| 4 | the giver describes the lines in the file itself | also how lines meet, in full |
| 5 | | the giver describes the lines in the file itself. Used for grids of heights |

The Ordnance Survey had a variant of its own, CITF, with more kinds of line (80, 81, 82 and 83) and a quality for every single point.

The standard has three parts: the structures, plain NTF, and NTF inside ISO 8211 (then BS 6690). This page describes plain NTF.

## What opens it

| Program | What it does |
|---|---|
| [GDAL](https://gdal.org/en/stable/drivers/vector/ntf.html) | free library, reads plain NTF of the Ordnance Survey's products |
| [FME](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/ntf/ntf.htm) | commercial converter |
| NTF2I and I2NTF in [VMSLAMPS](https://github.com/1SpatialGroupLtd/VMSLAMPS) | old converters for VMS between NTF (version 1.1 and 2.0, levels 1 to 3) and Laser-Scan's own format; free source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Strategi user guide](https://digimap.edina.ac.uk/help/files/resource-hub/downloads/osmanuals/strat41.pdf), Ordnance Survey, version 4.1, November 1999. Chapters 6 and 7 describe the lines
- [Land-Form PROFILE user guide](https://digimap.edina.ac.uk/help/files/resource-hub/downloads/osmanuals/profil_w.pdf), Ordnance Survey, version 4.0, May 2001. Contours and grids of heights
- GDAL's reader: [ntfrecord.cpp](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogrsf_frmts/ntf/ntfrecord.cpp), [ntffilereader.cpp](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogrsf_frmts/ntf/ntffilereader.cpp), [ntf_generic.cpp](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogrsf_frmts/ntf/ntf_generic.cpp), [ntf_raster.cpp](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogrsf_frmts/ntf/ntf_raster.cpp) and [ntf.h](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogrsf_frmts/ntf/ntf.h)
- Laser-Scan's [description of NTF](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/CONVERT/REFERENCE/NTF_FORMAT.RNO), its writer [I2NTF](https://github.com/1SpatialGroupLtd/VMSLAMPS/tree/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/I2NTF/SRC) and its reader [NTF2I](https://github.com/1SpatialGroupLtd/VMSLAMPS/tree/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/NTF2I/SRC). Each kind of line has a file of its own
- [Article on Wikipedia](https://en.wikipedia.org/wiki/National_Transfer_Format)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [SDTS (Spatial Data Transfer Standard)](../s/sdts-spatial-data-transfer-standard.md) and [DSFL](../d/dsfl.md), the American and the Danish exchange format
- The American [National Imagery Transmission Format](../n/national-imagery-transmission-format.md) also uses `.ntf`, but is a different thing

## Technical specification

The file is ASCII text. A line has at most 80 characters. Columns are counted from 1.

- Columns 1 and 2 give the kind of the line
- The last two characters are a mark for "goes on" (`1`: the next line belongs to this one, `0`: finished) and `%`
- A following line starts with `00`. To join the lines, drop the last two characters of the one and the `00` of the other. All columns below are those of the first line, or of the following line where said
- With lines of fixed length there can be spaces between the last value and the mark
- On magnetic tape the file is cut into blocks of 2000 bytes

### Kinds of line

| Code | |
|---|---|
| 01 | head of the volume |
| 02 | head of the database |
| 03 | description of a field |
| 04 | description of a line |
| 05 | feature code |
| 07 | head of a section |
| 11, 12, 13 | name, place of a name, place of a name along a curve |
| 14 | attributes |
| 15 | point |
| 16 | node |
| 21 | shape in two dimensions |
| 22 | shape in three dimensions |
| 23 | line |
| 24 | chain |
| 26 | line made of a chain |
| 31, 33 | polygon, complex polygon |
| 34 | collection |
| 40 | description of an attribute |
| 42 | list of codes |
| 43, 44, 45 | text, its place, its look |
| 50, 51 | head of a grid, column of a grid |
| 90 | comment |
| 99 | end of the volume |

### 01, head of the volume

Example: `01ORDNANCE SURVEY  1993091000000130200V \0%`

| Columns | |
|---|---|
| 3–22 | giver |
| 23–42 | receiver |
| 43–50 | date, year month day |
| 51–54 | serial number |
| 55–56 | number of the volume |
| 57 | level |
| 58–61 | version, `0200` = 2.00 |
| 62 | `V` lines of varying length, `F` fixed length |
| 63 | the character that ends a line, `%`. A space also stands for `%` |
| 64 | the character that ends a text, `\` |

### 02, head of the database

| Columns | |
|---|---|
| 3–22 | name of the product, for example `Strategi_01.99` |
| 23–42 | name of the data dictionary |
| 43–50 | its date |
| 51–70 | name of the database again |
| 71–78 | its date |

The following line has the name of the list of feature codes in 3–22 and its date in 23–30. In version 2.0, columns 59–60 give the kind of data; 4 = nodes and lines.

GDAL tells the products apart by the name.

### 05, feature code

3–6 code, 7–16 short comment, 17–36 class, from 37 a description that ends with `\`.

### 07, head of a section

| Columns | |
|---|---|
| 3–12 | name of the section, such as a map square |
| 13 | kind of coordinates, 1 = longitude and latitude, 2 = rectangular |
| 14 | 1 = vector |
| 15–19 | digits of each coordinate, XYLEN |
| 20 | unit, 1 = degrees, 2 = metres, 3 = feet, 4 = seconds of arc |
| 21–30 | factor for x and y, with three implied decimals (`0000001000` = 1.0) |
| 31–35 | digits of each height, ZLEN |
| 36 | unit of the height |
| 37–46 | factor for heights, three implied decimals |
| 47–56 | origin x |
| 57–66 | origin y |
| 67–76 | zero level of the heights; in version 1.1 only 67–74 |

The following line has, in columns 3–42, the smallest x, the smallest y, the largest x and the largest y in ten columns each. 43–52 are for the accuracy, 53–60 is the date of the survey, 61–68 of the last change and 69–76 of the copyright.

Place = coordinate × factor + origin.

### 14, attributes

3–8 number of the attribute line. Then pairs of a two-letter name and a value. The width of the value comes from line 40; a value without a fixed width ends with `\`.

`14000001FC5611RBOPNSHERWOOD FOREST\0%` holds `FC` = 5611, `RB` = O and `PN` = SHERWOOD FOREST. `FC` is the feature code, `PN` a name, `NU` a road number, `TX` a text, `OR` a direction in tenths of a degree.

Line 40 gives: 3–4 the two-letter name, 5–7 the width (blank if it varies), 8–12 the form (`I4`, `A*`), from 13 the long name ended by `\` and a description ended by `\`.

### 15 point and 23 line

At level 3 in version 2.0:

| Columns | |
|---|---|
| 3–8 | own number |
| 9–14 | number of the shape (21 or 22) |
| 15–16 | how many attribute lines |
| 17–22 | number of the first attribute line; more follow |

In version 1.1 there is no count: 15–20 is the number of the attribute line and 21–26 the number of a name.

At levels 1 and 2:

| Columns | |
|---|---|
| 3–8 | own number |
| 9–16 | `HT` and a height in 6 digits (lines), or `OR` and a direction in tenths of a degree in 6 digits (points), or empty |
| 17–20 | feature code |

Here the shape comes directly after its point or line.

### 21, shape

| Columns | |
|---|---|
| 3–8 | number of the shape |
| 9 | 1 point, 2 line |
| 10–13 | number of coordinate pairs |
| from 14 | for each pair: x (XYLEN digits), y (XYLEN digits), one character for the quality |

At level 1, Laser-Scan uses the quality for the pen: 0 = move to this point without a line, 1 = draw. At level 3 there follow the attributes of the shape: a count of 2 digits (not in version 1.1) and a number of 6 digits.

GDAL also reads kinds 3 and 4 as lines, 5 as an arc through three points and 7 as a circle given by its middle and a point on it.

Line 22 has a height after the quality of each pair: x, y, quality, z (ZLEN digits), quality of z.

### 16, node

3–8 own number, 9–14 number of the shape of its point, 15–18 number of lines that meet here. For each: 1 digit (1 the line starts here, 2 it ends here), 6 digits number of the shape, 4 digits direction (tenths of a degree, clockwise from grid north) and 1 digit level.

### 24 chain, 26 line of a chain, 31 and 33 polygon, 34 collection

- Chain: 3–8 own number, 9–12 number of parts, then for each 6 digits number of the shape and 1 digit direction (1 forwards, 2 backwards)
- Line made of a chain (26): like line 23, but with the number of the chain in place of the shape
- Polygon (31): 3–8 own number, then the number of its chain
- Complex polygon (33): 3–8 own number, 9–12 number of parts, then for each 6 digits number of a polygon and 1 character sign. After them 6 digits each: a shape, the attributes and a name
- Collection (34): 3–8 own number, 9–12 number of parts, then for each 2 digits kind of line and 6 digits its number. After them the numbers of the attributes and a name

The end of the last two is as in version 1.1.

### 11 and 12, names

Line 11: 3–8 own number, 9–12 feature code, 13–14 length of the text (up to 99), the text from 15.

Line 12: 3–6 font, 7–9 height in tenths of a millimetre, 10 which point of the text sits on the place (9 = not known), 11–14 angle in tenths of a degree. At level 3 there follow the numbers of the shape (15–20) and of the name (21–26). At levels 1 and 2 the shape comes as the next line.

### 43, 44, 45, text

Version 2.0 uses these at level 3 instead of 11 and 12. Line 43: 3–8 own number, 9–10 number of places, then for each 2 digits "which one", 4 characters feature code and 6 digits number of the place; after them a count of 2 digits and the numbers of the attribute lines. The text itself is the attribute `TX`. Line 44: 3–8 own number, 9–10 number of looks, 11–16 number of the look (45), 17–22 number of the shape. The look gives: 9–12 font, 13–15 height in millimetres with one implied decimal, 16 which point of the text sits on the place (0–8), 17–20 angle in tenths of a degree, counter-clockwise from grid east.

### 50 and 51, grids of heights

Line 50 in Land-Form PROFILE:

| Columns | |
|---|---|
| 3–12 | name of the grid |
| 13–17, 18–22 | origin x, y |
| 23–30 | number of columns |
| 31–38 | number of rows |
| 39–42 | distance of columns in metres |
| 43–46 | distance of rows in metres |

Each line 51 is one column of the grid, from west to east: 3–10 number of the column, 11–18 number of heights, then the heights from south to north, 5 digits each. They go on over as many following lines as needed. A tile has 501 × 501 heights at 10 metres. Multiply them by the height factor of line 07.

The older Landranger grids place these fields differently and use 4 digits for each height.

### 90 comment and 99 end

A comment is free text. The last line of a file also has a free text, usually `End Of Transfer Set`, and a digit that says whether another volume follows.

## Open questions and notes

- The guides of the Ordnance Survey and GDAL agree on every field of lines 01, 02, 05, 07, 14, 21, 22, 50 and 51 that both describe
- Laser-Scan's programs are independent of GDAL and agree with it on the lines described here. What this page says about version 1.1, about levels 1 and 2 without attribute lines, about line 26, the ends of lines 33 and 34 and the following lines of 02 and 07 comes from Laser-Scan alone
- The British Standard itself wasn't seen
- GDAL names these products: Land-Line, Strategi, Meridian, Boundary-Line, BaseData.GB, OSCAR, ADDRESS-POINT, Code-Point, Land-Form PROFILE and the Landranger contours and heights

## Sources

- [Strategi user guide](https://digimap.edina.ac.uk/help/files/resource-hub/downloads/osmanuals/strat41.pdf)
- [Land-Form PROFILE user guide](https://digimap.edina.ac.uk/help/files/resource-hub/downloads/osmanuals/profil_w.pdf)
- [ntfrecord.cpp](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogrsf_frmts/ntf/ntfrecord.cpp)
- [ntffilereader.cpp](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogrsf_frmts/ntf/ntffilereader.cpp)
- [ntf_generic.cpp](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogrsf_frmts/ntf/ntf_generic.cpp)
- [ntf_raster.cpp](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogrsf_frmts/ntf/ntf_raster.cpp)
- [ntf.h](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogrsf_frmts/ntf/ntf.h)
- [NTF_FORMAT.RNO](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/CONVERT/REFERENCE/NTF_FORMAT.RNO)
- [I2NTF](https://github.com/1SpatialGroupLtd/VMSLAMPS/tree/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/I2NTF/SRC)
- [NTF2I](https://github.com/1SpatialGroupLtd/VMSLAMPS/tree/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/NTF2I/SRC)
- [Article on Wikipedia](https://en.wikipedia.org/wiki/National_Transfer_Format)
