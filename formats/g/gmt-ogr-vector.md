---
id: gmt-ogr-vector
name: "GMT vector text (OGR/GMT)"
also_known_as: ["OGR/GMT", "GMT ASCII vectors"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["gmt"]
mime_types: []
platforms: []
developers: ["Brent Wood", "Paul Wessel", "GMT team"]
first_released: "<=2009"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# GMT vector text (OGR/GMT)

A text format for map objects, used by the Generic Mapping Tools (GMT). It keeps the old and simple GMT table of coordinates, and puts all extra facts, such as names and the map projection, in comment lines. Older GMT programs skip these comments, so they can still draw the file.

## How to recognise it

The first line is `# @VGMT1.0`, often followed by the kind of geometry, such as `@GPOLYGON`. Plain GMT tables with the same ending have no such line.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| 1.0 | first version, `@VGMT1.0` | GMT description |
| plain GMT table | only coordinates and lines that start with `>` | GMT description, GDAL page |

## What opens it

| Program | What it does |
|---|---|
| GMT | reads and writes the format |
| GDAL | reads and writes the format; reads plain GMT tables too |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GMT, "The OGR/GMT vector data format"](https://docs.generic-mapping-tools.org/latest/reference/ogrgmt-format.html): the full description, with examples for each kind of geometry
- [GDAL GMT page](https://gdal.org/en/stable/drivers/vector/gmt.html): what GDAL does with it

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Golden Software Surfer grid](../g/golden-software-surfer-grid.md): grids that GMT reads too

## Technical specification

Plain text. Each point is one line: X, Y and possibly more numbers, separated by spaces or tabs. A line that starts with `>` begins a new line or polygon. All extra facts are in lines that start with `#`, as codes with `@`.

At the start of the file:

| Code | Meaning |
|---|---|
| `@V` | version, `GMT1.0` |
| `@G` | geometry of the whole file: `POINT`, `MULTIPOINT`, `LINESTRING`, `MULTILINESTRING`, `POLYGON`, `MULTIPOLYGON` |
| `@R` | limits: west/east/south/north |
| `@Je` | projection as an EPSG number |
| `@Jg` | projection as a GMT option |
| `@Jp` | projection as a PROJ text |
| `@Jw` | projection as OGC WKT |
| `@N` | names of the values, separated by `|` |
| `@T` | types of the values: `string`, `integer`, `double`, `datetime`, `logical` |

The line `# FEATURE_DATA` ends this part. Then, for each object:

| Code | Meaning |
|---|---|
| `@D` | the values, separated by `|`, in the order of `@N` |
| `@P` | this polygon is an outer ring |
| `@H` | this polygon is a hole in the outer ring before it; it goes round in the other direction and has no `@D` |

A text with spaces stands in double quotes. A backslash stands before a special character, such as a quote or the `|` sign, inside a value.

## Open questions and notes

- The description names 2009 as the time when GDAL's `ogr2ogr` began to write the format. The first date of the format itself isn't given.

## Sources

- [GMT, "The OGR/GMT vector data format"](https://docs.generic-mapping-tools.org/latest/reference/ogrgmt-format.html)
- [GDAL GMT page](https://gdal.org/en/stable/drivers/vector/gmt.html)
