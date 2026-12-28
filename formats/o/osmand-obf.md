---
id: osmand-obf
name: "OsmAnd map (OBF)"
also_known_as: ["OsmAnd Binary Maps Format"]
kinds: ["scientific or geospatial", "vector"]
extensions: ["obf"]
mime_types: []
platforms: ["Android", "iOS"]
developers: ["OsmAnd"]
first_released: ">=2010"
date_basis: "sourced limit: [OsmAnd on Wikipedia](https://en.wikipedia.org/wiki/OsmAnd), first release of the program on 1 June 2010"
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

# OsmAnd map (OBF)

A map for use without a network in the phone app OsmAnd. It is made from OpenStreetMap and holds roads, buildings, addresses, places of interest, bus lines and data for finding a route.

## How to recognise it

TrID found that the files start with `08 02 90 01`. In the terms of the format this is field 1 (version) with the value 2, followed by field 18 (date).

## Versions and variants

The files are at version 2. The parts inside can be left out, so there are files with only a road map or only contour lines.

## What opens it

| Program | What it does |
|---|---|
| OsmAnd (Android, iOS, open source) | shows the maps and finds routes with them |
| OsmAndMapCreator (Java, open source) | makes them from OpenStreetMap data |

## Documentation

- [OBF format](https://osmand.net/docs/technical/osmand-file-formats/osmand-obf), OsmAnd
- [OBF.proto](https://github.com/osmandapp/OsmAnd-resources/blob/1079238b93aa45874ee08901d682c07a3a53c5a9/protos/OBF.proto), definition of all fields
- [OBF](https://wiki.openstreetmap.org/wiki/OBF) on the OpenStreetMap wiki
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-o.html)

## Samples

None recorded yet.

## Original software

- [OsmAnd 3.6.3](https://archive.org/details/net.osmand.plus_363), 2020, for Android, with the source code
- [Free releases of OsmAnd](https://osmand.net/docs/versions/free-versions/), from the makers: many versions for Android

None of them was opened for this page.

## Related formats

- [OpenStreetMap PBF](../o/openstreetmap-pbf.md): the source data
- [Maps.me and Organic Maps map (MWM)](../m/maps-me-mwm.md): maps of a rival app
- [Imspector MSR / OBF](../i/imspector-msr-obf.md) uses `.obf` for something else
- [Navitel map](../n/navitel-map.md) and [iGO and NNG map](../i/igo-nng-map.md): maps of other navigation programs

## Technical specification

The file is written in the way of Protocol Buffers, but the sizes of the big parts have a fixed 32 bits. Fields at the top:

| Field | Content |
|---|---|
| 1 | version |
| 18 | date the file was made |
| 4 | public transport |
| 6 | map |
| 7 | addresses |
| 8 | places of interest |
| 9 | routing |
| 10 | faster routing |
| 32 | version again, at the end, to show that the file is complete |

Coordinates count tiles at zoom 31. A file should stay under 2 GB.

## Open questions and notes

None recorded yet.

## Sources

- [OBF format](https://osmand.net/docs/technical/osmand-file-formats/osmand-obf)
- [OBF.proto](https://github.com/osmandapp/OsmAnd-resources/blob/1079238b93aa45874ee08901d682c07a3a53c5a9/protos/OBF.proto)
- [OBF](https://wiki.openstreetmap.org/wiki/OBF)
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-o.html)
