---
id: geoconcept
name: "GeoConcept map and export"
also_known_as: ["GeoConcept Map", "Geoconcept Export", "GXT", "GCT", "GCM", "GCR"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["gcm", "gcr", "gxt", "gct"]
mime_types: []
platforms: []
developers: ["Geoconcept"]
first_released: "<=2007"
date_basis: "sourced limit: the copyright line of the reader written with the maker's help"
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

# GeoConcept map and export

GeoConcept is a mapping program. Its own map is a pair of closed files, `.gcm` and `.gcr`. For exchange it writes a text file, `.gxt`, with an optional second file, `.gct`, that defines the classes of objects.

## How to recognise it

- `.gxt`: a text file whose first lines begin with `//$`, for example `//$DELIMITER "tab"`.
- `.gct`: a text file with the line `//#SECTION CONFIG`.
- The map: two files with the same name and the endings `.gcm` and `.gcr`.

## Versions and variants

- The map, in two closed files.
- The text export. Older exports have the ending `.txt`, newer ones `.gxt`.
- Two formats of coordinates in the export, 1 (relative) and 2 (absolute).

## What opens it

| Program | What it does |
|---|---|
| [GDAL](https://gdal.org/), up to version 3.10 | reads and writes the text export; the driver was removed in version 3.11 |
| [FME](https://safe.com/) | reads and writes the map (commercial) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL's page on the export](https://github.com/OSGeo/gdal/blob/4852226bd20c16a559d976dffcded9d0e2ab5d60/doc/source/drivers/vector/geoconcept.rst), with the syntax of both text files and an example.
- [geoconcept.c](https://github.com/OSGeo/gdal/blob/4852226bd20c16a559d976dffcded9d0e2ab5d60/ogr/ogrsf_frmts/geoconcept/geoconcept.c) and [geoconcept.h](https://github.com/OSGeo/gdal/blob/4852226bd20c16a559d976dffcded9d0e2ab5d60/ogr/ogrsf_frmts/geoconcept/geoconcept.h), the reader and writer; the copyright is Geoconcept's and the French mapping agency IGN's.
- [geoconcept_syscoord.c](https://github.com/OSGeo/gdal/blob/4852226bd20c16a559d976dffcded9d0e2ab5d60/ogr/ogrsf_frmts/geoconcept/geoconcept_syscoord.c), the numbered coordinate systems.
- [FME's page on the map](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/geoconcept/geoconcept.htm) and its [list of the fields](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/geoconcept/Feature_Representation.htm).

## Samples

None recorded yet.

## Original software

- GeoConcept.

## Related formats

- [MapInfo Interchange Format](../m/mapinfo-mif-mid.md), a similar text export of another mapping program.

## Technical specification

**The text export (`.gxt`)**

Lines end with CR LF, LF or CR. A line that starts with `//` is a comment, unless the next character is `$` (an instruction) or `#` (a line of the definition file, which may also stand here).

| Instruction | Meaning |
|---|---|
| `//$DELIMITER "tab"` | character between the fields; GDAL accepts only the tab |
| `//$QUOTED-TEXT "no"` | whether text is in quotation marks |
| `//$CHARSET ANSI` | `ANSI` (Windows), `DOS` or `MAC` |
| `//$UNIT Distance=m` | unit of distances or angles. The documentation has an equals sign, GDAL's code reads and writes a colon |
| `//$FORMAT 2` | format of the coordinates |
| `//$SYSCOORD {Type: 2001}` | number of the coordinate system, if needed with a time zone: `{Type: 2001};{TimeZone: 31}` |
| `//$FIELDS Class=...;Subclass=...;Kind=...;Fields=...` | columns of a class. Kind is 1 for points, 2 lines, 3 text, 4 polygons |
| `//$2DOBJECT`, `//$3DOBJECTMONO`, `//$3DOBJECT` | the next object is flat or has heights. GDAL reads a height at every point for both kinds with heights and doesn't say how they differ |

Every other line is one object, with its fields separated by tabs:

1. identifier, class, subclass, name
2. number of the user's fields, and these fields
3. geometry

| Kind | Geometry (each X Y may be followed by a height) |
|---|---|
| Point, text | X, Y, and optionally an angle in tenths of a degree, anticlockwise |
| Line | first point, last point, number of further points, then all points but the first; the last point so appears twice |
| Polygon | first point, number of further points, the points; then optionally the number of further rings, each written in the same way |

A further ring that lies within an earlier polygon is a hole; otherwise it is another island of the same object.

In format 1 the points after the first are meant to be relative. GDAL writes the previous point minus the current one, but reads the numbers as absolute, so its two halves disagree. Format 2 is absolute throughout.

**The definition file (`.gct`)**

Lines start with `//#` and form nested sections, each closed by a line such as `//#ENDSECTION CONFIG`.

| Section | Entries |
|---|---|
| `CONFIG` | holds all others |
| `MAP` | name, unit and precision of the map |
| `TYPE` | name and number of a class |
| `SUBTYPE` | name, number, kind (`POINT`, `LINE`, `TEXT`, `POLYGON`) and `3D` (`2D`, `3DM` or `3D`, matching the three instructions above) |
| `FIELD` | name, number, kind (`INT`, `REAL`, `MEMO`, `CHOICE`, `DATE`, `TIME`, `LENGTH`, `AREA`), and a list of values for `CHOICE` |

Built-in fields have an `@` before the name: `@Identifier`, `@Class`, `@Subclass`, `@Name`, `@NbFields`, `@X`, `@Y`, `@XP`, `@YP`, `@Graphics`, `@Angle`.

**The map (`.gcm` and `.gcr`)**

The layout is not published. FME reports classes and subclasses, flat and three-dimensional objects, the angle in tenths of a degree, stored lengths and areas, and an appearance made of numbers that point into tables of the map: colours, pattern, width, icon and symbol.

## Open questions and notes

- The text export is described from one program's code and documentation. It was written together with the maker, but no independent reader was found.

## Sources

- Removal of the driver: [GDAL's decision on old drivers](https://gdal.org/en/latest/development/rfc/rfc108_driver_removal_3_11.html)
- [GDAL's page on the export](https://github.com/OSGeo/gdal/blob/4852226bd20c16a559d976dffcded9d0e2ab5d60/doc/source/drivers/vector/geoconcept.rst)
- [geoconcept.c](https://github.com/OSGeo/gdal/blob/4852226bd20c16a559d976dffcded9d0e2ab5d60/ogr/ogrsf_frmts/geoconcept/geoconcept.c)
- [geoconcept.h](https://github.com/OSGeo/gdal/blob/4852226bd20c16a559d976dffcded9d0e2ab5d60/ogr/ogrsf_frmts/geoconcept/geoconcept.h)
- [geoconcept_syscoord.c](https://github.com/OSGeo/gdal/blob/4852226bd20c16a559d976dffcded9d0e2ab5d60/ogr/ogrsf_frmts/geoconcept/geoconcept_syscoord.c)
- [FME's page on the map](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/geoconcept/geoconcept.htm)
- [list of the fields](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/geoconcept/Feature_Representation.htm)
