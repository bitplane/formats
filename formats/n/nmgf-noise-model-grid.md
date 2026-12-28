---
id: nmgf-noise-model-grid
name: "NMGF (Noise Model Grid Format)"
also_known_as: ["NMBGF", "NMAGF", "Noise Model Binary Grid Format"]
kinds: ["scientific or geospatial"]
extensions: ["grd"]
mime_types: []
platforms: ["Windows"]
developers: ["Wasmer Consulting"]
first_released: "1994"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples"]
---

# NMGF (Noise Model Grid Format)

Grids of noise values around airports, with roads, houses and other features of the map. The noise programs Noisemap, INM and BNoise write it, and NMPlot draws lines of equal noise from it. The US Air Force and the US Federal Aviation Administration sponsored the standard. It can also hold other values, such as temperature or rainfall.

## How to recognise it

The binary form starts with `TITL`. In the text form the first five characters that aren't blank are `{TITL`.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| 1.0, March 1994 | First version | NMGF standard |
| 1.1, March 1995 | `DAPY` | NMGF standard |
| 2.0, August 1996 | Sections inside sections; less tied to noise | NMGF standard |
| 2.1, February 1997 | `BKMP` | NMGF standard |
| 2.2, June 1997 | `DPAL` | NMGF standard |
| 2.21, January 1998 | New name for one kind of map feature | NMGF standard |
| 2.3, September 1998 | The text form | NMGF standard |
| 2.4, March 2000 | `HEAD` | NMGF standard |
| 2.5, May 2002 | `UTMC` | NMGF standard |

## What opens it

| Program | What it does |
|---|---|
| NMPlot | draws maps with lines of equal value |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NMGF standard, version 2.5](https://web.archive.org/web/2004id_/http://www.wasmerconsulting.com/nmgf.htm), archived: every section, with examples.
- [Quick start](https://web.archive.org/web/2004id_/http://www.wasmerconsulting.com/nmgf_quickstart.htm), archived.
- [ZIP file with the standard and a C library](https://web.archive.org/web/2004id_/http://www.wasmerconsulting.com/nmgf.zip), archived.

## Samples

- The ZIP file of the standard has small examples in both forms (not opened).

## Original software

- [NMPlot 4.93](https://web.archive.org/web/2004/http://www.wasmerconsulting.com/nmplot.htm) by Wasmer Consulting, archived: free of charge, for Windows 95 to XP. The page also has a version for MS-DOS and the source code. Whether the downloads were archived was not looked at

## Related formats

- [Golden Software Surfer grid](../g/golden-software-surfer-grid.md) is another grid format with the ending `.grd`.

## Technical specification

A file is a list of sections. Each has a name of four letters, fixed values, and perhaps further sections inside. A reader can skip sections that it doesn't know. The first is `TITL`, the last `ENDF`.

**Binary form.** The name is followed by a 4-byte length. It counts groups of 4 bytes and includes the sections inside, but not the name and the length. Numbers have 4 bytes, low byte first. A string is its number of characters and then the characters, filled with spaces to a multiple of 4. A fixed word has 4 characters.

**Text form.** The same with braces and spaces, for example `{TITL Grid Vers 2 3}`. Strings stand in double quotes, and coordinates in round brackets with a comma. In a string, a quote or a brace stands between two more braces, as in `{"}`; `{n}` and `{r}` for the ends of lines, and `{1B}` for any character by its number.

**Coordinates** are longitude and latitude in degrees on WGS-84, with east and north positive. `CART` changes to metres or feet from a given point, and `UTMC` to a UTM zone.

**`GRID`** has:

1. a name
2. NI and NJ, the number of points from west to east and from south to north
3. the distance between points in both directions, and its unit, `FEET` or `METR`
4. the coordinates of point (1, 1), the lower left corner
5. a rotation in degrees, against the clock
6. NI × NJ values

The values go column by column: all points of the first column from south to north, then the next column to the east.

**`SUBG`** is a finer grid inside another. It gives its own name, the name of the other grid, the point (I, J) of that grid where it starts, and its size, which must be odd and at least 3 both ways. Its points lie half as far apart. Points that also exist in the other grid (row and column number both odd) are left out. That leaves (3 × NI × NJ − NI − NJ − 1) / 4 values, in the same order.

**Other sections:**

| Name | Holds |
| --- | --- |
| `DPAL` | single points with a value |
| `MTRC` | what is measured, and the unit |
| `GTSH` | lowest and highest valid value |
| `DAPY` | the area in which the values are valid |
| `PNTS`, `PNTM`, `LINS`, `LINM`, `LINC`, `ARES`, `AREM` | points, lines and areas of the map |
| `BKMP` | a map in another file |
| `SORC` | where the data comes from |
| `DESS`, `DESL`, `DATE`, `TIME`, `PERS`, `PROG`, `WARN` | descriptions |
| `HEAD`, `ZCRD` | direction and height of an object |
| `ATRC`, `ATRF`, `ATRI`, `ATRS`, `ATRT` | free values |

## Open questions and notes

- Noisemap also makes `.fea` files (features) and `.top` files (ground heights) of this family.
- Two searches of public code found no reader. The maker's library only writes these files.

## Sources

- Date: the list of versions in the standard.
- [NMGF standard, version 2.5](https://web.archive.org/web/2004id_/http://www.wasmerconsulting.com/nmgf.htm)
- [Quick start](https://web.archive.org/web/2004id_/http://www.wasmerconsulting.com/nmgf_quickstart.htm)
- [ZIP file with the standard and a C library](https://web.archive.org/web/2004id_/http://www.wasmerconsulting.com/nmgf.zip)
- [NMPlot](https://web.archive.org/web/2004/http://www.wasmerconsulting.com/nmplot.htm), archived
