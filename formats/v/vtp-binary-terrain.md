---
id: vtp-binary-terrain
name: "VTP Binary Terrain"
also_known_as: ["BT"]
kinds: ["scientific or geospatial"]
extensions: ["bt"]
mime_types: []
platforms: []
developers: ["Ben Discoe"]
first_released: "1997"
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

# VTP Binary Terrain

Height maps for the Virtual Terrain Project, a set of free programs for showing real landscapes. Ben Discoe made the format to be simpler than the files that map offices give out.

## How to recognise it

Files start with the text `binterr1.` and a digit for the version.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.0 | 1997 | First version | [Virtual Terrain Project](http://vterrain.org/Implementation/Formats/BT.html) |
| 1.1 | July 2001 | Datum added; borders stored more exactly | as above |
| 1.2 | November 2001 | Map projection can be in a separate `.prj` file | as above |
| 1.3 | June 2003 | Scale for the heights; feet as a unit | as above |

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads and writes version 1.3; 16- and 32-bit whole numbers and 32-bit floating-point; not the packed `.bt.gz` files |
| Virtual Terrain Project | the original programs and library |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Virtual Terrain Project: The BT file format](http://vterrain.org/Implementation/Formats/BT.html)

## Samples

- [Virtual Terrain Project](http://vterrain.org/Implementation/Formats/BT.html): the description links to samples

## Original software

None recorded yet.

## Related formats

- [USGS ASCII DEM](../u/usgs-ascii-dem.md): the older kind of height map the author wanted to replace

## Technical specification

From the author's description. Numbers have the low byte first.

| Place | Length | What it holds |
|---|---|---|
| 0 | 10 | `binterr1.3` |
| 10 | 4 | Columns |
| 14 | 4 | Rows |
| 18 | 2 | Bytes for each height, 2 or 4 |
| 20 | 2 | 1 if the heights are floating-point |
| 22 | 2 | Unit: degrees, metres or one of two kinds of feet |
| 24 | 4 | UTM zone and datum |
| 28 | 32 | Left, right, bottom and top border |
| 60 | 2 | 1 if there is a `.prj` file |
| 62 | 4 | Scale of the heights in metres |

The header is 256 bytes long. The heights follow column by column, each column from south to north. The value -32768 means that nothing is known about a point.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Virtual Terrain Project: the BT format](http://vterrain.org/Implementation/Formats/BT.html)
- [gdal: `frmts/raw/btdataset.cpp`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/frmts/raw/btdataset.cpp)
- [Virtual Terrain Project: The BT file format](http://vterrain.org/Implementation/Formats/BT.html)
