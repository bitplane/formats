---
id: zmap-plus-vector
name: "Z-MAP Plus vector data"
also_known_as: ["Landmark Z-Map vector file"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["dat"]
mime_types: []
platforms: []
developers: []
first_released: "unknown"
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "second reader"]
---

# Z-MAP Plus vector data

Z-MAP Plus, Landmark's mapping program for oil exploration, exchanges contours, faults, measured points and text as formatted text files. The better known files of the program are its [grids](../z/zmap-plus-grid.md).

## How to recognise it

- By the ending `.dat`, which many other formats share. If the file has a header, it names one of the file types `CNTR`, `DATA`, `FALT`, `VERT` or `TEXT`; `GRID` is the grid file.

## Versions and variants

- Files with and without a header describing the columns.

## What opens it

| Program | What it does |
|---|---|
| [FME](https://safe.com/) | reads and writes it (commercial) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/zmap/zmap.htm), an overview.
- [FME's list of the fields](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/zmap/Feature_Representation.htm), for each type of file.

## Samples

None recorded yet.

## Original software

- Landmark Z-MAP Plus.

## Related formats

- [ZMap Plus grid](../z/zmap-plus-grid.md), the grid of the same program; [Zycor Graphics File](../z/zycor-graphics-file.md), its finished maps.

## Technical specification

The file is a table in text form, one point per logical record. The header, if there is one, gives:

| Field | Meaning |
|---|---|
| Format name | up to 47 characters |
| File type | `CNTR` contours, `DATA` points, `FALT` faults, `VERT` vertices, `TEXT` text, `GRID` grid |
| Line length | characters in one line of the file, usually 80 |
| Number of lines | how many lines make one logical record, usually 1 |
| Null value | number that stands for "no value", 1.0E+30 by default |
| Columns | the list of fields, at most 50 |

The coordinates are in columns called `X (EASTING)` and `Y (NORTHING)`, or `LATITUDE` and `LONGITUDE`.

| Type | Further columns |
|---|---|
| Contour | number of the line, elevation, a mark that is 1 at the first piece of a contour and 0 where a contour goes on, and the side of the slope: 2 downhill to the left, 4 to the right |
| Fault, vertex | `SEG I.D.`, a number that is the same for all points of one line |
| Text | `CHARACTER_TEXT` (up to 47 characters), `TEXT_ANGLE` (anticlockwise from the X axis), `TEXT_SIZE` (inches) |

## Open questions and notes

- FME also knows records for a history and for comments; what they look like is not said.
- How the header is written, character by character, was not found. The page on the [grid file](../z/zmap-plus-grid.md) describes the header of that sister format.

## Sources

- Date: no source
- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/zmap/zmap.htm)
- [FME's list of the fields](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/zmap/Feature_Representation.htm)
