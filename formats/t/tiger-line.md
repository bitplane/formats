---
id: tiger-line
name: "TIGER/Line files"
also_known_as: ["TIGER/Line", "Topologically Integrated Geographic Encoding and Referencing"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["rt1", "rt2", "rt3", "rt4", "rt5", "rt6", "rt7", "rt8", "rta", "rtb", "rtc", "rte", "rth", "rti", "rtm", "rtp", "rtr", "rts", "rtt", "rtu", "rtz"]
mime_types: []
platforms: []
developers: ["U.S. Census Bureau"]
first_released: "<=1992"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date"]
---

# TIGER/Line files

The street and boundary maps of the U.S. Census Bureau in their old text form. Each county is a set of files, one for each kind of record. The files hold roads, rivers, railways and borders as lines, with street names and house numbers. Newer TIGER maps are given out as shapefiles and are not in this format.

## How to recognise it

A set of files with the same name and the endings `.RT1`, `.RT2` and so on. The name is `TGR` and five digits for state and county. There is no signature. Each line starts with the letter or digit of its record type, followed by four characters for the version. A line of record type 1 has 228 characters and one of type 2 has 208.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| 1992 to 2005 | GDAL's reader was made for the files of 1998 and also takes the others; widths and columns differ between years | GDAL source and page |
| 2002 | record types `E` and `U` are planned but not in the files yet | Census data dictionary |
| later | shapefiles | Census Bureau |

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads all record types and joins types 1 and 2 to lines |
| FME | reads the lines, landmarks and areas (closed program) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TIGER/Line 2002, chapter 6: Data Dictionary](https://www.statewidedatabase.org/data/ch6_2002-V061102a.pdf): each record type with its columns (PDF)
- [GDAL TIGER page](https://gdal.org/en/stable/drivers/vector/tiger.html): record types as layers, and the years it was tried with
- [GDAL tigercompletechain.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/ogr/ogrsf_frmts/tiger/tigercompletechain.cpp): columns of record types 1 and 2 for several years
- [Census Bureau, TIGER/Line documents](https://www.census.gov/programs-surveys/geography/technical-documentation/complete-technical-documentation/tiger-geo-line.html): the newer files

## Samples

- [11001.zip](https://www2.census.gov/geo/tiger/TIGER1992/11/11001.zip), the District of Columbia in the edition of 1992
- [TGR11001.ZIP](https://www2.census.gov/geo/tiger/tiger2006se/DC/TGR11001.ZIP), the same in the second edition of 2006
- [All editions](https://www2.census.gov/geo/tiger/) on the server of the Census Bureau

## Original software

There is no original program: the files are how the Census Bureau gave out its maps.

## Related formats

- [Shapefile](../s/shapefile.md): the form in which TIGER maps are given out now

## Technical specification

All files are ASCII with lines of a fixed width. Columns are counted from 1. In every record column 1 is the type and columns 2 to 5 are the version.

**Record type 1**, one line of the map (2002):

| Columns | Contents |
|---|---|
| 6–15 | number of the line (TLID) |
| 16 | marks a line of which only one side is in the file |
| 17 | source of the line |
| 18–19, 20–49, 50–53, 54–55 | street name: direction, name, type, direction |
| 56–58 | class of the line (CFCC), such as a road or a river |
| 59–106 | house numbers on both sides |
| 107–116 | ZIP codes left and right |
| 131–190 | state, county, tract and block left and right |
| 191–200, 201–209 | longitude and latitude of the start |
| 210–219, 220–228 | longitude and latitude of the end |

**Record type 2**, the points between start and end:

| Columns | Contents |
|---|---|
| 6–15 | number of the line |
| 16–18 | number of this record, if a line needs more than one |
| 19–208 | ten points, each with 10 characters of longitude and 9 of latitude |

Coordinates are whole numbers with a sign, in degrees × 1,000,000. A point with both values zero marks the end of the list. The full line is the start from type 1, all points from type 2 in order, and the end from type 1.

**Other types**

| Type | Contents |
|---|---|
| 3 | further area codes, only in older years |
| 4, 5 | other names of a line, and the list of names |
| 6 | further house numbers |
| 7, 8 | landmarks, and the areas that belong to them |
| `A`, `B`, `E`, `S` | codes of areas |
| `C` | names of places |
| `H` | history of line numbers |
| `I` | which area lies on the left and right of each line |
| `M` | source of the data |
| `P` | a point inside each area |
| `R` | range of line numbers |
| `T` | numbers of the end points |
| `U` | lines that cross above and below each other |
| `Z` | ZIP+4 codes |

An area is made by collecting its lines through type `I`.

## Open questions and notes

- The year 1992 is the oldest that GDAL names. The first files may be older.
- Columns of the other record types and of other years are in the data dictionary of each year and in GDAL's source.

## Sources

- [TIGER/Line 2002, chapter 6: Data Dictionary](https://www.statewidedatabase.org/data/ch6_2002-V061102a.pdf)
- [GDAL TIGER page](https://gdal.org/en/stable/drivers/vector/tiger.html)
- [GDAL tigercompletechain.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/ogr/ogrsf_frmts/tiger/tigercompletechain.cpp)
- [Census Bureau, TIGER/Line documents](https://www.census.gov/programs-surveys/geography/technical-documentation/complete-technical-documentation/tiger-geo-line.html)
