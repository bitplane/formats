---
id: opendrive-xodr
name: "ASAM OpenDRIVE"
also_known_as: ["OpenDRIVE", "XODR"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["xodr", "xodrz"]
mime_types: []
platforms: []
developers: ["VIRES Simulationstechnologie", "ASAM"]
first_released: "2005"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["original software"]
---

# ASAM OpenDRIVE

A description of a road network for driving simulators. It holds the exact line of each road as lines, arcs, spirals and curves, and beside it the lanes, their marks, the signs and the junctions. It is an XML format.

## How to recognise it

XML text whose first element is `<OpenDRIVE>`, with a `<header>` that has the version in `revMajor` and `revMinor`. A file ending in `.xodrz` is the same XML, packed with gzip.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| 0.7 | 2005, first version | Wikipedia |
| 1.1 | 11 April 2007 | Wikipedia |
| 1.2 | 6 January 2008 | Wikipedia |
| 1.3 | 7 August 2010 | Wikipedia |
| 1.4 | 4 November 2015 | Wikipedia |
| 1.5 | 17 February 2019 | Wikipedia |
| 1.9.0 | 2026, the newest one when this page was written; the versions between aren't listed here | ASAM |

## What opens it

| Program | What it does |
|---|---|
| libOpenDRIVE | open C++ library that reads the file and makes lines and surfaces from it |
| GDAL | from version 3.10, through libOpenDRIVE; its manual says that version 1.4 is supported. It gives reference lines, lanes, lane borders, road marks, objects and signals as separate layers |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ASAM OpenDRIVE](https://www.asam.net/standards/detail/opendrive/): the maker's page, with the newest version
- [Header](https://publications.pages.asam.net/standards/ASAM_OpenDRIVE/ASAM_OpenDRIVE_Specification/v1.9.0/specification/06_general_architecture/06_04_header.html): version, projection and offset
- [Reference line](https://publications.pages.asam.net/standards/ASAM_OpenDRIVE/ASAM_OpenDRIVE_Specification/v1.9.0/specification/09_geometries/09_02_road_reference_line.html), [spirals](https://publications.pages.asam.net/standards/ASAM_OpenDRIVE/ASAM_OpenDRIVE_Specification/v1.9.0/specification/09_geometries/09_04_spiral.html), [arcs](https://publications.pages.asam.net/standards/ASAM_OpenDRIVE/ASAM_OpenDRIVE_Specification/v1.9.0/specification/09_geometries/09_05_arc.html) and [parametric curves](https://publications.pages.asam.net/standards/ASAM_OpenDRIVE/ASAM_OpenDRIVE_Specification/v1.9.0/specification/09_geometries/09_06_param_poly3.html): the shapes, in the specification of version 1.9.0
- [Elevation](https://publications.pages.asam.net/standards/ASAM_OpenDRIVE/ASAM_OpenDRIVE_Specification/v1.9.0/specification/10_roads/10_05_elevation.html) and [lanes](https://publications.pages.asam.net/standards/ASAM_OpenDRIVE/ASAM_OpenDRIVE_Specification/v1.9.0/specification/11_lanes/11_01_introduction.html): height, cross fall and lanes
- [libOpenDRIVE, OpenDriveMap.cpp](https://github.com/pageldev/libOpenDRIVE/blob/f26ea3665a725b53f0a13690b019796522220989/src/OpenDriveMap.cpp): an open reader
- [GDAL XODR page](https://gdal.org/en/stable/drivers/vector/xodr.html): what GDAL takes from the file
- [Wikipedia, OpenDRIVE](https://en.wikipedia.org/wiki/OpenDRIVE_%28specification%29): the history of the versions

## Samples

- [Signalized_T_Intersection.xodr](https://github.com/asam-ev/ASAM-OpenX-Examples/blob/669b7403a0b23bfc2e69f976f46ebfd42b8fb708/ASAM_OpenDRIVE/Signalized_T_Intersection.xodr), an example by ASAM
- [test.xodr](https://github.com/pageldev/libOpenDRIVE/blob/f26ea3665a725b53f0a13690b019796522220989/tests/test.xodr) (333,663 bytes), a test file of libOpenDRIVE
- Test files of GDAL: [5g_living_lab_A39_Wolfsburg-West.xodr](https://github.com/OSGeo/gdal/blob/c9aa849e9a51941f02093f081deac54259fa4a31/autotest/ogr/data/xodr/5g_living_lab_A39_Wolfsburg-West.xodr) (797,446 bytes), a real motorway

## Original software

Not found. The titles of archive.org were searched for "OpenDRIVE", for programs only. The web archive's index of vires.com has no file with a name that points to the format or to its road editor.

## Related formats

None known.

## Technical specification

The file is XML. The parts below are the ones that make the drawing; the specification has many more elements for traffic rules, railways, bridges and tunnels.

`<header>` can hold `<geoReference>`, a PROJ text that names the map projection, and `<offset>`. Without them the coordinates are plain metres in a local system.

Each `<road>` has a reference line in `<planView>`. It is a row of `<geometry>` elements with these attributes: `s` (distance along the road where the piece starts), `x` and `y` (start point), `hdg` (direction at the start, in radians) and `length`. Each `<geometry>` holds one shape:

| Element | Shape |
|---|---|
| `<line>` | straight |
| `<arc curvature>` | arc with a constant curvature |
| `<spiral curvStart curvEnd>` | clothoid: the curvature changes evenly from one value to the other |
| `<paramPoly3>` | u(p) = aU + bU·p + cU·p² + dU·p³, and v(p) in the same way. `pRange` says if p runs from 0 to 1 (`normalized`) or from 0 to the length (`arcLength`) |
| `<poly3 a b c d>` | older form: v as a cubic of u |

A positive curvature bends to the left. u and v are measured from the start point, along the start direction and to the left of it.

Beside the road two directions are used: `s` along the line, and `t` across it with positive values to the left. Heights come from `<elevationProfile>`. Each `<elevation>` starts at its own `s` and gives the height as a + b·ds + c·ds² + d·ds³, where ds is the distance from that start. The cross fall (`<superelevation>`) uses the same formula and gives an angle. A positive one makes the road fall to the right.

`<lanes>` splits the road into sections. The middle lane has the number 0 and no width. Lanes to the left have positive numbers and lanes to the right negative ones. Their width is again a cubic of ds, given by `<width>`, or their outer edge is given by `<border>`. `<roadMark>` describes the painted lines.

`<objects>` and `<signals>` are placed by `s` and `t`. `<junction>` says which roads and lanes are joined.

## Open questions and notes

- `pRange` must be there in version 1.9.0. libOpenDRIVE takes `normalized` when it is missing.

## Sources

- [ASAM OpenDRIVE](https://www.asam.net/standards/detail/opendrive/)
- [Header](https://publications.pages.asam.net/standards/ASAM_OpenDRIVE/ASAM_OpenDRIVE_Specification/v1.9.0/specification/06_general_architecture/06_04_header.html)
- [Reference line](https://publications.pages.asam.net/standards/ASAM_OpenDRIVE/ASAM_OpenDRIVE_Specification/v1.9.0/specification/09_geometries/09_02_road_reference_line.html)
- [spirals](https://publications.pages.asam.net/standards/ASAM_OpenDRIVE/ASAM_OpenDRIVE_Specification/v1.9.0/specification/09_geometries/09_04_spiral.html)
- [arcs](https://publications.pages.asam.net/standards/ASAM_OpenDRIVE/ASAM_OpenDRIVE_Specification/v1.9.0/specification/09_geometries/09_05_arc.html)
- [parametric curves](https://publications.pages.asam.net/standards/ASAM_OpenDRIVE/ASAM_OpenDRIVE_Specification/v1.9.0/specification/09_geometries/09_06_param_poly3.html)
- [Elevation](https://publications.pages.asam.net/standards/ASAM_OpenDRIVE/ASAM_OpenDRIVE_Specification/v1.9.0/specification/10_roads/10_05_elevation.html)
- [lanes](https://publications.pages.asam.net/standards/ASAM_OpenDRIVE/ASAM_OpenDRIVE_Specification/v1.9.0/specification/11_lanes/11_01_introduction.html)
- [libOpenDRIVE, OpenDriveMap.cpp](https://github.com/pageldev/libOpenDRIVE/blob/f26ea3665a725b53f0a13690b019796522220989/src/OpenDriveMap.cpp)
- [GDAL XODR page](https://gdal.org/en/stable/drivers/vector/xodr.html)
- [Wikipedia, OpenDRIVE](https://en.wikipedia.org/wiki/OpenDRIVE_%28specification%29)
