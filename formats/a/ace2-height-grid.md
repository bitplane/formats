---
id: ace2-height-grid
name: "ACE2 height grid"
also_known_as: ["Altimeter Corrected Elevations 2"]
kinds: ["scientific or geospatial"]
extensions: ["ace2"]
mime_types: []
platforms: []
developers: ["De Montfort University"]
first_released: "<=2009"
date_basis: "sourced limit: the date of the oldest description"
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

# ACE2 height grid

A height map of the whole world in tiles of 15 by 15 degrees. It joins the heights measured by the space shuttle with those from radar satellites. Beside the heights there are tiles that say where each height comes from and how good it is.

## How to recognise it

There is no header and no signature. The extension is `.ACE2`, and the name gives the south-west corner and the spacing of the points, for example `30S120W_5M.ACE2`. The file size is one of those in the table below.

## Versions and variants

| Spacing | Name ends in | Points in a row | Bytes for heights | Bytes for the other layers |
|---|---|---|---|---|
| 5 minutes | `_5M` | 180 | 129,600 | 64,800 |
| 30 seconds | `_30S` | 1,800 | 12,960,000 | 6,480,000 |
| 9 seconds | `_9S` | 6,000 | 144,000,000 | 72,000,000 |
| 3 seconds | `_3S` | 18,000 | 1,296,000,000 | 648,000,000 |

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads heights and layers, also when packed as `.ACE2.gz` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL ace2dataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/raw/ace2dataset.cpp): names, sizes, value types and the meaning of the layer numbers
- [Notes that came with the 3-second heights, 2 November 2009 (archived)](https://web.archive.org/web/2014/http://tethys.eaprs.cse.dmu.ac.uk/ACE2/docs/README_3sec_heights.txt): size, type, byte order, row order and the special values, from the makers; the notes on the [other layers](https://web.archive.org/web/2014/http://tethys.eaprs.cse.dmu.ac.uk/ACE2/docs/README_3sec_matrices.txt) are the same for them
- [ACE2 at De Montfort University, "Reading ACE2" (archived)](https://web.archive.org/web/2014/http://tethys.eaprs.cse.dmu.ac.uk/ACE2/shared/reading_ace2): sample code from the makers
- [ACE2 at De Montfort University, "Overview" (archived)](https://web.archive.org/web/2014/http://tethys.eaprs.cse.dmu.ac.uk/ACE2/shared/overview): what went into the data

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [DTED](../d/dted.md): height tiles of the American mapping agency

## Technical specification

The file is nothing but the values, low byte first, row by row. The northernmost row comes first and each row runs from west to east. All tiles are square.

A height of −500 stands for the sea and −32,768 for a gap. Heights count from the EGM96 geoid and positions are on WGS84.

The name begins with the corner: two digits and `N` or `S` for the latitude, three digits and `E` or `W` for the longitude.

| Word in the name | Content | Type |
|---|---|---|
| none | height in metres | 4-byte float |
| `_SOURCE_` | where the height comes from, 0 to 6 | 2-byte integer |
| `_QUALITY_` | how exact it is, 0 (unknown) and 1 (worse than 16 m) to 5 (within 1 m) | 2-byte integer |
| `_CONF_` | how far it can be trusted: 0 none, 1 worked out from neighbours, 2 to 4 low, 5 to 12 medium, 13 to 16 high, 17 and up water inside the land | 2-byte integer |

For `_SOURCE_`: 0 is the plain shuttle data, or another map near the poles; 1 a filled gap; 2 and 3 shuttle data corrected with satellites; 4 a lake; 5 other maps corrected with satellites, only in the far north; 6 satellite data alone.

## Open questions and notes

- The meaning of the layer numbers comes from the lists in GDAL.
- GDAL does not treat −500 and −32,768 in a special way.

## Sources

- [GDAL ace2dataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/raw/ace2dataset.cpp)
- [Notes that came with the 3-second heights, 2 November 2009 (archived)](https://web.archive.org/web/2014/http://tethys.eaprs.cse.dmu.ac.uk/ACE2/docs/README_3sec_heights.txt)
- [other layers](https://web.archive.org/web/2014/http://tethys.eaprs.cse.dmu.ac.uk/ACE2/docs/README_3sec_matrices.txt)
- [ACE2 at De Montfort University, "Reading ACE2" (archived)](https://web.archive.org/web/2014/http://tethys.eaprs.cse.dmu.ac.uk/ACE2/shared/reading_ace2)
- [ACE2 at De Montfort University, "Overview" (archived)](https://web.archive.org/web/2014/http://tethys.eaprs.cse.dmu.ac.uk/ACE2/shared/overview)
