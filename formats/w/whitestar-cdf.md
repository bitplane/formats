---
id: whitestar-cdf
name: "WhiteStar CDF map data"
also_known_as: ["GeoGraphix CDF", "Cartographic Data Format"]
kinds: ["vector", "scientific or geospatial"]
extensions: []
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
needs: ["date", "documentation", "samples", "second reader"]
---

# WhiteStar CDF map data

CDF, the Cartographic Data Format, holds the map data of GeoGraphix's mapping package GES (GeoGraphix Exploration System). The WhiteStar Corporation in the United States sold digital maps in it, mostly to the oil, gas and pipeline industries.

## How to recognise it

- No signature is recorded. The data are records with a type letter: `B` starts an object, `C` holds coordinates and `D` a label.

## Versions and variants

- Only version 1.0 is named.

## What opens it

| Program | What it does |
|---|---|
| [FME](https://safe.com/) | reads and writes it (commercial) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/whitestar/whitestar.htm), an overview.
- [FME's list of the attributes](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/whitestar/Feature_Representation.htm), with the values of the object and label records.

## Samples

None recorded yet.

## Original software

- GeoGraphix Exploration System (GES).

## Related formats

- [USGS Digital Line Graph](../u/usgs-digital-line-graph.md), which has a similar scheme of major and minor codes.

## Technical specification

The positions of the fields within a record are not given by either page. What the records hold:

| Record | Contents |
|---|---|
| `B`, header of an object | a word for the kind of object (`POLYLINE` or `TEXT`), major code (0 to 999), minor code (0 to 9999), and a flag "implied closure": 0 for lines, 1 for polygons |
| `C`, coordinates | the points of the object, each with a mark whether the pen is up or down; a raised pen ends one line or polygon and begins the next |
| `D`, label | text of up to 212 characters, its length, height, unit of the height, angle, orientation and justification |

An object has one header, then any number of coordinate records, then any number of label records. The format is flat (two dimensions), has no holes in polygons and no attributes of the user's own.

Coordinates are usually decimal degrees of latitude and longitude, sometimes degrees, minutes and seconds. The file also names its coordinate system, and other projections are possible.

Values in a label:

| Field | Values |
|---|---|
| Height | whole number, 0 to 99999 |
| Unit of the height | `L` latitude and longitude, `M` metres, `F` feet, `R` relative, `O` other |
| Angle | 0 to 360 degrees; FME says that the file counts the other way round than its own anticlockwise angle, so clockwise |
| Orientation | `V` rather vertical, `Z` rather horizontal |
| Horizontal justification | `L`, `C` or `R` |
| Vertical justification | `T`, `C` or `B` |

When FME writes a file without given codes, it uses the major code 200 ("manmade") and the minor codes 0300 for points, 0100 for areas and 0200 for lines.

## Open questions and notes

- Everything here comes from the pages of one program. The widths of the fields and the way the coordinate system is written are not known.

## Sources

- Date: no source
- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/whitestar/whitestar.htm)
- [FME's list of the attributes](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/whitestar/Feature_Representation.htm)
