---
id: elas-raster
name: "ELAS raster (NASA Earth Resources Laboratory)"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["elas"]
mime_types: []
platforms: []
developers: ["NASA"]
first_released: "<=1981"
date_basis: "sourced limit: [NASA's report on the program](https://archive.org/details/NASA_NTRS_Archive_19820014705) is of September 1981; our estimate without a source: about 1980"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "specification", "samples", "original software"]
---

# ELAS raster (NASA Earth Resources Laboratory)

The picture format of ELAS, a program for satellite pictures from NASA's Earth Resources Laboratory. GDAL could read it until version 3.10.

## How to recognise it

Not recorded yet.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| GDAL≤3.10 | decodes the picture: driver taken out in GDAL 3.11, so an older release is needed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for ELAS and had only reports by NASA, such as those of [1981](https://archive.org/details/NASA_NTRS_Archive_19820014705) and [1991](https://archive.org/details/NASA_NTRS_Archive_19920013473).

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

GDAL's change log lists ELAS among the raster drivers taken out in version 3.11. Its older documentation could not be opened, because the site asks automated programs to stay away from old versions.

## Sources

- Date: [NASA's report on the program](https://archive.org/details/NASA_NTRS_Archive_19820014705) is of September 1981; our estimate without a source: about 1980
- [gdal: `NEWS.md`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/NEWS.md)
