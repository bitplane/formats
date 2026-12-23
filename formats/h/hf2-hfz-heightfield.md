---
id: hf2-hfz-heightfield
name: "HF2 / HFZ heightfield"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["hf2", "hfz"]
mime_types: []
platforms: []
developers: ["Bundysoft"]
first_released: "~2010"
date_basis: "estimate, with a sourced limit of <=2011"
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

# HF2 / HFZ heightfield

HF2 is a compact format for tables of heights, made for the landscape program L3DT. HFZ is the same file packed with gzip.

## How to recognise it

Files begin with `HF2` and a zero byte. HFZ files are gzip files.

## Versions and variants

| Extension | Packing | Source |
|---|---|---|
| `.hf2` | differences only | L3DT documentation |
| `.hfz`, `.hf2.gz` | differences, then gzip | L3DT documentation |

## What opens it

| Program | What it does |
|---|---|
| L3DT | original program |
| LibHFZ (C, LGPL) | the makers' library |
| GDAL | reads and writes both kinds, with the position on the map |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [L3DT: HF2 specification](http://www.bundysoft.com/docs/doku.php?id=l3dt:formats:specs:hf2)
- [GDAL: HF2](https://gdal.org/en/stable/drivers/raster/hf2.html)

## Samples

None recorded yet.

## Original software

- [L3DT](http://www.bundysoft.com/), Windows
- [GDAL](https://gdal.org/), open source; writes the format

## Related formats

None recorded yet.

## Technical specification

From the specification: a 28-byte header with the width, height, tile size (256 is normal), precision and scale, then optional extra data. The map is cut into square tiles. Each tile has a scale and an offset. Each line has its first height in full, then the differences in 1, 2 or 4 bytes.

## Open questions and notes

None recorded yet.

## Sources

- Date: [gdal: `NEWS-1.x.md`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/NEWS-1.x.md) (GDAL 1.8.0 adds the HF2 driver)
- [gdal: `doc/source/drivers/raster/hf2.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/hf2.rst)
- [L3DT: HF2 specification](http://www.bundysoft.com/docs/doku.php?id=l3dt:formats:specs:hf2)
