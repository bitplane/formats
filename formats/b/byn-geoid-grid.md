---
id: byn-geoid-grid
name: "BYN geoid grid"
also_known_as: ["Natural Resources Canada BYN"]
kinds: ["scientific or geospatial"]
extensions: ["byn", "err"]
mime_types: []
platforms: []
developers: ["Natural Resources Canada"]
first_released: "<=2018"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "original software"]
---

# BYN geoid grid

A grid of heights used in surveying by Natural Resources Canada. Each value says how far the geoid, the surface that stands for sea level, lies above or below the ellipsoid that GPS works with. It can also hold deflections of the vertical, gravity or terrain heights.

## How to recognise it

There is no signature. GDAL accepts a file when the first 80 bytes make sense as a header: edges, spacing and codes all within their limits. The extensions are `.byn`, and `.err` for a grid of error estimates.

## Versions and variants

No versions were found. The header says what the grid holds, how wide its numbers are and in which byte order they stand.

## What opens it

| Program | What it does |
|---|---|
| [GDAL](https://gdal.org/en/stable/drivers/raster/byn.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL: BYN driver](https://gdal.org/en/stable/drivers/raster/byn.html): a short description
- [GDAL: `byndataset.h`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/frmts/raw/byndataset.h): the header, field by field

## Samples

None recorded yet.

## Original software

The program itself was not found as a download. Natural Resources Canada offers its height program on the web:

- [GPS·H](https://webapp.csrs-scrs.nrcan-rncan.gc.ca/geod/tools-outils/gpsh.php): computes heights with the geoid models of the office

That page was opened, and the titles of archive.org were searched.

## Related formats

None recorded yet.

## Technical specification

An 80-byte header, then the grid. GDAL reads the header as little-endian whatever the byte order field says, and uses that field for the grid only.

| Offset | Size | Meaning |
|---|---|---|
| 0, 4 | 4 each | south and north edge, in seconds of arc |
| 8, 12 | 4 each | west and east edge, in seconds of arc |
| 16, 18 | 2 each | spacing from north to south and from west to east, in seconds of arc |
| 20 | 2 | 0 local or regional, 1 whole world |
| 22 | 2 | what the grid holds: 0 not defined, 1 distance between geoid and ellipsoid, 2 deflection north to south, 3 deflection east to west, 4 gravity, 5 terrain heights, 6 height of the sea surface, 7 its topography, 8 speed of ocean currents, 9 others |
| 24 | 8 | factor between stored and real values, a double |
| 32 | 2 | bytes per value: 2 or 4 |
| 34 | 2 | height system: 0 not given, 1 CGVD28, 2 CGVD2013, 3 NAVD 88 |
| 36 | 4 | spare |
| 40 | 2 | 0 data, 1 error estimates, 2 speed of change, 3 error of that speed |
| 42 | 2 | a finer type. For type 1: 0 geoid height, 1 height anomaly, 2 height transformation. Types 4 and 5 have lists of their own, in the source linked above |
| 44 | 2 | reference frame: 0 ITRF or WGS84, 1 NAD83(CSRS) |
| 46 | 2 | ellipsoid: 0 GRS80, 1 WGS84, 2 ALT1, 3 GRS67, 4 ELLIP1, 5 ALT2, 6 ELLIP2, 7 Clarke 1866 |
| 48 | 2 | byte order of the grid: 0 big-endian, 1 little-endian |
| 50 | 2 | 1: a scale of 1,000 applies to the edges and the spacing. GDAL then multiplies the stored numbers by 1,000 |
| 52 | 8 | Wo, the potential of the geoid, a double |
| 60 | 8 | GM, the Earth's gravitational constant, a double |
| 68 | 2 | tide system: 0 free, 1 mean, 2 zero |
| 70 | 2 | number of the reference frame's realisation |
| 72 | 4 | epoch as a year with decimals, a float |
| 76 | 2 | 0 values at points, 1 means over cells |
| 78 | 2 | spare |

There are (north − south) / spacing + 1 rows, and as many columns by the same rule from west to east. Rows run from north to south, each from west to east. Values are whole numbers with a sign, and the factor at 24 turns them into real ones.

A place without a value holds 32767 in 2-byte grids, and 9999 times the factor in 4-byte grids.

## Open questions and notes

- Some files have `CC` in every byte from Wo on, so GDAL does not judge a file by those fields.

## Sources

- Date: [GDAL: `byndataset.h`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/frmts/raw/byndataset.h) has a 2018 copyright; the format itself is older by an unknown time
- [GDAL: `byndataset.cpp`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/frmts/raw/byndataset.cpp)
- [GDAL: BYN driver](https://gdal.org/en/stable/drivers/raster/byn.html)
