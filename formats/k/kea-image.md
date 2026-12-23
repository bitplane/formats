---
id: kea-image
name: "KEA image"
also_known_as: ["KEA"]
kinds: ["scientific or geospatial"]
extensions: ["kea"]
mime_types: []
platforms: []
developers: ["Peter Bunting", "Sam Gillingham", "Landcare Research"]
first_released: "2013"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# KEA image

KEA is a file format for satellite and map pictures, named after the New Zealand bird. Peter Bunting and Sam Gillingham made it, with funding from Landcare Research in New Zealand. It stores everything GDAL can describe about a picture inside an [HDF5](../h/hdf5.md) file, with compression.

## How to recognise it

By the `.kea` extension. The file itself is an HDF5 file.

## Versions and variants

No version numbers for the format were found.

## What opens it

| Program | What it does |
|---|---|
| [KEALib](https://kealib.org/) (C++, with Python bindings) | the makers' own library: reads and writes everything |
| GDAL | reads, writes and updates, when built with KEALib and HDF5 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The KEA image file format](https://doi.org/10.1016/j.cageo.2013.03.025), Bunting and Gillingham, Computers & Geosciences, 2013
- [KEALib](https://kealib.org/), the project's site, and its [source](https://github.com/ubarsc/kealib)
- [GDAL's page on the format](https://gdal.org/en/stable/drivers/raster/kea.html)

## Samples

None recorded yet.

## Original software

- [KEALib](https://kealib.org/): writes it

## Related formats

- [HDF5](../h/hdf5.md): the container it is stored in

## Technical specification

From GDAL's page: an HDF5 file holding any number of bands, each with its own number type, stored in blocks (256 pixels square by default) and deflate-compressed at level 1 by default. Each band can have a description, a no-data value, a colour table, a table of attributes, reduced-size copies and a mask. Position on the map is kept as a transform with a WKT projection, or as control points.

## Open questions and notes

- The names of the groups inside the HDF5 file were not looked up.
- The survey had a second entry called "KEA", dated 1998 by guess; it is the same format.

## Sources

- [gdal: `doc/source/drivers/raster/kea.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/kea.rst)
- Date: [journal record](https://doi.org/10.1016/j.cageo.2013.03.025), August 2013
- <https://kealib.org/>
- <https://gdal.org/en/stable/drivers/raster/kea.html>
