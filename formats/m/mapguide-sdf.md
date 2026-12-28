---
id: mapguide-sdf
name: "Spatial Data File (Autodesk MapGuide SDF)"
also_known_as: ["SDF 3", "SDF3", "Autodesk Spatial Data File", "Spatial Data Format"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["sdf"]
mime_types: []
platforms: []
developers: ["Autodesk"]
first_released: "<=1999"
date_basis: "sourced limit: Autodesk's page on the SDF Loader, saved in April 1999"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Spatial Data File (Autodesk MapGuide SDF)

SDF is the map file of Autodesk's web mapping program MapGuide and of AutoCAD Map 3D. Version 3 is a single file that uses the storage layer of the database SQLite, but puts binary records of its own into it.

## How to recognise it

- Version 3 starts like every SQLite 3 database, with the text `SQLite format 3` and a zero byte. Tables with names such as `SCHEMA`, `DATA:...`, `KEY:...` and `RTREE:...` tell it from others.
- Ordinary SQLite programs can't make sense of the tables, says Wikipedia.

## Versions and variants

- **SDF 3**, one file. The version number inside is 3.0 or 3.1.
- **Older versions** needed a second file, `.sif`, with a spatial index, and could have a third, `.kif`, with an index of keys. Their layout is not described here.
- Many formats share the ending, among them [Intematix SDF](../i/intematix-sdf.md), [SDF package with textures (Snowdrop engine)](../s/snowdrop-sdf.md) and [Surface Data File (SDF)](../s/surfstand-sdf.md).

## What opens it

| Program | What it does |
|---|---|
| [FDO Toolbox](https://github.com/jumpinjackie/fdotoolbox) | reads and converts it |
| [FDO](https://www.osgeo.org/projects/fdo/) | the library with the original reader and writer |
| [FME](https://safe.com/) | reads and writes it (commercial) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Autodesk's own reader and writer in the FDO library, open source under the LGPL; read here in [a copy on GitHub](https://github.com/jumpinjackie/fdo/blob/1aae70d4c2f19bcc8583d428d4c6f7016909dc57/Providers/SDF/Src/Provider/SchemaDb.cpp): `SchemaDb.cpp` (description of the classes), [DataIO.cpp](https://github.com/jumpinjackie/fdo/blob/1aae70d4c2f19bcc8583d428d4c6f7016909dc57/Providers/SDF/Src/Provider/DataIO.cpp) (records), [KeyDb.cpp](https://github.com/jumpinjackie/fdo/blob/1aae70d4c2f19bcc8583d428d4c6f7016909dc57/Providers/SDF/Src/Provider/KeyDb.cpp) (keys), [RTree.cpp](https://github.com/jumpinjackie/fdo/blob/1aae70d4c2f19bcc8583d428d4c6f7016909dc57/Providers/SDF/Src/Provider/RTree.cpp) and [RTreeInfrastructure.h](https://github.com/jumpinjackie/fdo/blob/1aae70d4c2f19bcc8583d428d4c6f7016909dc57/Providers/SDF/Src/Provider/RTreeInfrastructure.h) (spatial index), [BinaryWriter.cpp](https://github.com/jumpinjackie/fdo/blob/1aae70d4c2f19bcc8583d428d4c6f7016909dc57/Providers/SDF/Src/Provider/BinaryWriter.cpp) (strings), [ExInfoDb.cpp](https://github.com/jumpinjackie/fdo/blob/1aae70d4c2f19bcc8583d428d4c6f7016909dc57/Providers/SDF/Src/Provider/ExInfoDb.cpp) (extra information).
- Geometry in the same library: [GeometryType.h](https://github.com/jumpinjackie/fdo/blob/1aae70d4c2f19bcc8583d428d4c6f7016909dc57/Fdo/Unmanaged/Inc/Common/GeometryType.h), [Polygon.cpp](https://github.com/jumpinjackie/fdo/blob/1aae70d4c2f19bcc8583d428d4c6f7016909dc57/Fdo/Unmanaged/Src/Geometry/Fgf/Polygon.cpp), [CurveString.cpp](https://github.com/jumpinjackie/fdo/blob/1aae70d4c2f19bcc8583d428d4c6f7016909dc57/Fdo/Unmanaged/Src/Geometry/Fgf/CurveString.cpp).
- [SQLiteTable.cpp](https://github.com/jumpinjackie/fdo/blob/1aae70d4c2f19bcc8583d428d4c6f7016909dc57/Utilities/SQLiteInterface/SQLiteTable.cpp), how the tables are found.
- [Wikipedia: Spatial Data File](https://en.wikipedia.org/wiki/Spatial_Data_File), versions and tools.

## Samples

None recorded yet.

## Original software

- Autodesk MapGuide, AutoCAD Map 3D.
- [Autodesk MapGuide SDF Loader](https://web.archive.org/web/19990429053052/http://www.mapguide.com:80/docs/sdf_load.htm) for Windows 95 and NT, 1999: it made the SDF files for MapGuide Release 4. The saved page describes it. Whether its download was saved was not checked
- [CD of AutoCAD Map Release 3](https://archive.org/details/Autodesk_AutoCAD_Map_Release_3_Autodesk_1999_12903-014808-0010), 1999: its folder `SDFLOADR` holds an SDF Loader of early 1998, with [`SDFLOAD.DOC`](https://archive.org/download/Autodesk_AutoCAD_Map_Release_3_Autodesk_1999_12903-014808-0010/Autodesk%20AutoCAD%20Map%20Release%203%20%28Autodesk%29%281999%29%2812903-014808-0010%29.iso/SDFLOADR/SDFLOAD.DOC) (366,080 bytes), by its name the manual

## Related formats

- [Autodesk MapGuide SDL](../m/mapguide-sdl.md) and [MapGuide Map Window File](../m/mapguide-map-window-file.md), other files of MapGuide.
- [Autodesk IMX](../a/autodesk-imx.md), another Autodesk map file based on SQLite.
- [Well-known text and binary](../w/well-known-text-and-binary.md), whose binary form is close to the geometry used here.

## Technical specification

**Tables.** Each table is a tree of SQLite's lowest layer, which maps a record number or key to a block of bytes. There are no SQL columns. The first page of a table is found by its name in SQLite's own list `sqlite_master` or in an extra list, `fdo_master` (name, root page).

| Table | Contents |
|---|---|
| `SCHEMA` | version, coordinate system and description of the classes |
| `DATA:` and a name | the objects |
| `KEY:` and the class name | index of the identity fields |
| `RTREE:` and the class name | spatial index |
| `EXTENDEDINFO` | which geometry types occur; older programs ignore it |

Numbers are written in the byte order of the machine, so little-endian on a PC. Strings are UTF-8 with a zero byte at the end. In the `SCHEMA` table, a 32-bit length that includes the zero stands before the string; an empty string is just the length 0.

**SCHEMA.** Record 1 is two bytes, major and minor version. Record 2 is the coordinate system and begins with its name. Record 3 has the name and description of the schema, the number of classes and the record number of each class. The following records hold one class each:

1. 32-bit value with the type of class
2. name, description, name of the base class
3. number of properties, and for each a 32-bit type and its definition
4. number of identity properties, and their names
5. for a class with a shape, the name of the property that holds the main geometry

The definition of a data property: name, description, data type (32 bits), default value as a string, length, nullable (1 byte), precision, read-only (1 byte), scale, automatic (1 byte), read-only again (1 byte), and 1 byte that says whether a range or list of allowed values follows. The definition of a geometric property: name, description, geometry types (32 bits), and one byte each for height, measure and read-only.

**Objects.** The record of one object in a `DATA:` table:

| Size | Contents |
|---|---|
| 2 | number of the class |
| 4 × number of properties | offset of each value from the start of the record; properties of the base class come first |
| ... | the values |

A value reaches to the offset of the next one, the last to the end of the record. A value that isn't set takes no bytes; neither does an automatic number, which is the number of the record.

| Data type | Stored as |
|---|---|
| Boolean, byte | 1 byte |
| 16, 32 and 64-bit integers | 2, 4, 8 bytes |
| Single, double | 4, 8 bytes; decimal numbers also as a double |
| Date and time | year (2 bytes), month, day, hour, minute (1 byte each), seconds (4-byte float) |
| String | UTF-8 with a zero byte, no length |
| Geometry | see below |

**Geometry.** Two 32-bit numbers, then the coordinates as doubles. The first is the type:

| Type | Geometry |
|---|---|
| 1, 2, 3 | point, line string, polygon |
| 4, 5, 6 | several points, line strings, polygons |
| 7 | mixed collection |
| 10, 11 | curve string, curve polygon |
| 12, 13 | several curve strings, curve polygons |

The second gives the numbers per point: X and Y, plus 1 if there is a height, plus 2 if there is a measure. Types 2 and 3 go on with counts:

- a line string has its number of points, then the points
- a polygon has its number of rings, then for each ring the number of points and the points; the outer ring is first
- a curve has its start point, the number of segments, and for each segment a type: 130 is a circular arc with a middle and an end point, 131 a run of straight lines with a count and that many further points

**Spatial index.** An R-tree after Guttman. A node has the number of its branches (4 bytes), its level (4 bytes, 0 for a leaf) and room for 40 branches. A branch is a box of four doubles (lowest X, lowest Y, highest X, highest Y), a 32-bit record number and 4 bytes of padding.

## Open questions and notes

- Described from the maker's own code only; no independent reader was found, and no sample was checked.

## Sources

- Date: [Autodesk MapGuide SDF Loader](https://web.archive.org/web/19990429053052/http://www.mapguide.com:80/docs/sdf_load.htm), saved on 29 April 1999; also a [message of July 2006 on the FDO list](https://lists.osgeo.org/pipermail/fdo-internals/2006-July/000043.html)
- [a copy on GitHub](https://github.com/jumpinjackie/fdo/blob/1aae70d4c2f19bcc8583d428d4c6f7016909dc57/Providers/SDF/Src/Provider/SchemaDb.cpp)
- [DataIO.cpp](https://github.com/jumpinjackie/fdo/blob/1aae70d4c2f19bcc8583d428d4c6f7016909dc57/Providers/SDF/Src/Provider/DataIO.cpp)
- [KeyDb.cpp](https://github.com/jumpinjackie/fdo/blob/1aae70d4c2f19bcc8583d428d4c6f7016909dc57/Providers/SDF/Src/Provider/KeyDb.cpp)
- [RTree.cpp](https://github.com/jumpinjackie/fdo/blob/1aae70d4c2f19bcc8583d428d4c6f7016909dc57/Providers/SDF/Src/Provider/RTree.cpp)
- [RTreeInfrastructure.h](https://github.com/jumpinjackie/fdo/blob/1aae70d4c2f19bcc8583d428d4c6f7016909dc57/Providers/SDF/Src/Provider/RTreeInfrastructure.h)
- [BinaryWriter.cpp](https://github.com/jumpinjackie/fdo/blob/1aae70d4c2f19bcc8583d428d4c6f7016909dc57/Providers/SDF/Src/Provider/BinaryWriter.cpp)
- [ExInfoDb.cpp](https://github.com/jumpinjackie/fdo/blob/1aae70d4c2f19bcc8583d428d4c6f7016909dc57/Providers/SDF/Src/Provider/ExInfoDb.cpp)
- [GeometryType.h](https://github.com/jumpinjackie/fdo/blob/1aae70d4c2f19bcc8583d428d4c6f7016909dc57/Fdo/Unmanaged/Inc/Common/GeometryType.h)
- [Polygon.cpp](https://github.com/jumpinjackie/fdo/blob/1aae70d4c2f19bcc8583d428d4c6f7016909dc57/Fdo/Unmanaged/Src/Geometry/Fgf/Polygon.cpp)
- [CurveString.cpp](https://github.com/jumpinjackie/fdo/blob/1aae70d4c2f19bcc8583d428d4c6f7016909dc57/Fdo/Unmanaged/Src/Geometry/Fgf/CurveString.cpp)
- [SQLiteTable.cpp](https://github.com/jumpinjackie/fdo/blob/1aae70d4c2f19bcc8583d428d4c6f7016909dc57/Utilities/SQLiteInterface/SQLiteTable.cpp)
- [Wikipedia: Spatial Data File](https://en.wikipedia.org/wiki/Spatial_Data_File)
