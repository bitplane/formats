---
id: sxf-panorama-map
name: "SXF map file (KB Panorama)"
also_known_as: ["Storage and eXchange Format", "Panorama SXF"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["sxf"]
mime_types: []
platforms: ["Windows"]
developers: ["Topographic Service of the Russian armed forces", "KB Panorama"]
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: []
---

# SXF map file (KB Panorama)

A Russian exchange format for digital maps. One file normally holds one map sheet, with its points, lines, areas and lettering and the facts about each one. Its home is the Panorama mapping program. The appearance of the objects is not in the file: it comes from a separate classifier file with the ending `.rsc`.

## How to recognise it

The first four bytes are `53 58 46 00` ("SXF" and a zero). The next four bytes are the length of the first record: 400 in version 4, and 256 in version 3. Later in the file, each map object starts with `FF 7F FF 7F`.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| 2.3 | the way the checksum is made is described for this version and later | maker's description |
| 3.0 | first record of 256 bytes; the oldest version GDAL reads | GDAL source |
| 4.0 | first record of 400 bytes, corner coordinates as 8-byte numbers. Changed several times without a new number: splines and objects with more than 65,535 points (2004), Unicode text (2008), areas with several parts (2016), a fourth coordinate (2020) | maker's description |
| text form | the same content as a text file, with key words instead of fixed places | maker's description |

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads versions 3 and 4, with the `.rsc` file for layer names if it lies next to the map |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Vector format SXF, binary form, edition of 27 October 2020 (PDF, Russian)](http://gistoolkit.ru/download/doc/sxf4bin.pdf): the maker's full description of version 4.0
- [GDAL SXF driver page](https://gdal.org/en/stable/drivers/vector/sxf.html): which versions and objects are read
- [GDAL org_sxf_defs.h](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/ogr/ogrsf_frmts/sxf/org_sxf_defs.h): the record layouts of versions 3 and 4 as code

## Samples

- Test files of GDAL: [100_test.sxf](https://github.com/OSGeo/gdal/blob/c9aa849e9a51941f02093f081deac54259fa4a31/autotest/ogr/data/sxf/100_test.sxf) (33,508 bytes)

## Original software

- [GIS Panorama 15](https://gisinfo.ru/download/download.htm): the maker's page for downloads, for Windows
- [Older versions of GIS Panorama](https://gisinfo.ru/download/download_archives.htm): 13.6.9.50 to 15.6.0.66

## Related formats

None known.

## Technical specification

A binary file, low byte first. Coordinates come as X then Y, and X points **north** and Y **east**, the reverse of most formats.

| Part | Length | Content |
|---|---|---|
| Passport | 400 (version 4) | the map sheet |
| Data descriptor | 52 (version 4) | number of objects |
| Object records | varies | one after another |

Passport of version 4:

| Offset | Size | Field |
|---|---|---|
| 0 | 4 | `SXF`, zero |
| 4 | 4 | length of the passport, 400 |
| 8 | 4 | version, hexadecimal 00040000 |
| 12 | 4 | checksum: the sum of all bytes of the file, with this field counted as zero |
| 16 | 12 | date, `YYYYMMDD` and a zero |
| 28 | 32 | sheet number |
| 60 | 4 | scale denominator |
| 64 | 32 | sheet name |
| 96 | 4 | flags: state of the data, real or device coordinates, text coding (0 DOS, 1 Windows, 2 KOI-8), accuracy of the coordinates |
| 100 | 4 | EPSG code, or 0 |
| 104 | 64 | four corners in metres, X and Y each: south-west, north-west, north-east, south-east |
| 168 | 64 | the same corners as latitude and longitude in radians |
| 232 | 8 | one byte each: ellipsoid, height system, projection, coordinate system, unit in the plane, unit of height, kind of frame, kind of map |
| 240 | 64 | facts on the source map, such as survey date and magnetic declination |
| 304 | 8 | turning angle of a local system, in radians |
| 312 | 4 | device resolution, dots per metre |
| 316 | 32 | the four corners on the device |
| 348 | 4 | class number of the sheet frame |
| 352 | 48 | six 8-byte numbers for the projection: two standard parallels, central meridian, parallel of the main point, shift north, shift east |

The data descriptor begins with `DAT` and a zero, its length (52), the sheet number (32 bytes) and, at 40, the number of records.

Each object starts with 32 bytes:

| Offset | Size | Field |
|---|---|---|
| 0 | 4 | `FF 7F FF 7F` |
| 4 | 4 | length of the whole record, with this header |
| 8 | 4 | length of the coordinates in bytes |
| 12 | 4 | class number, looked up in the `.rsc` file |
| 16 | 4 | number in the group, and group |
| 20 | 3 | flags |
| 23 | 1 | range of scales at which the object shows |
| 24 | 4 | number of points if the count at 30 is 65535 |
| 28 | 2 | number of further parts |
| 30 | 2 | number of points of the first part |

The low 4 bits of the first flag byte give the kind: 0 line, 1 area, 2 point, 3 lettering, 4 vector (two points), 5 lettering template. Other flags say whether coordinates are whole numbers or floating point, whether they are short (2 or 4 bytes) or long (4 or 8 bytes), and whether there are heights, a text and further facts.

The points follow: X, Y and, in a 3D object, a height. A height is always floating point. Each further part starts with 4 bytes: 2 bytes for the high part of a large count and 2 bytes for the number of points. Further parts of an area are holes; further parts of a line continue it. In lettering, the text follows its points.

The facts about the object come last. Each has a 2-byte code, a type byte, a scale byte and the value. Types include DOS text (0), whole numbers of 1, 2 and 4 bytes, an 8-byte floating point number (8), Windows text (126) and Unicode text (127). For whole numbers the scale byte is a power of ten; for text it is the length.

## Open questions and notes

- The colours, line styles and symbols of the `.rsc` file are not covered here.
- The layout of the text form was not read.

## Sources

- [Vector format SXF, binary form, edition of 27 October 2020 (PDF, Russian)](http://gistoolkit.ru/download/doc/sxf4bin.pdf)
- [GDAL SXF driver page](https://gdal.org/en/stable/drivers/vector/sxf.html)
- [GDAL org_sxf_defs.h](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/ogr/ogrsf_frmts/sxf/org_sxf_defs.h)
