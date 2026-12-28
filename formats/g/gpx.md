---
id: gpx
name: "GPS Exchange Format"
also_known_as: ["GPX"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["gpx"]
mime_types: []
platforms: []
developers: ["Topografix"]
first_released: "2002"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# GPS Exchange Format

Points, planned routes and recorded tracks from GPS receivers, as XML. Many receivers, watches and map programs use it to exchange data.

## How to recognise it

XML text with the root element `<gpx`. In version 1.1 it has `version="1.1"` and the namespace `http://www.topografix.com/GPX/1/1`.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| 1.0 | 2002 | Topografix |
| 1.1 | schema of 9 August 2004 | Topografix |

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads 1.0 and 1.1, writes 1.1 |
| FME | has a reader and writer (closed program) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GPX: the GPS Exchange Format](https://www.topografix.com/gpx.asp): the maker's page with the dates of both versions
- [GPX 1.1 schema documentation](https://www.topografix.com/GPX/1/1/): every element with its type
- [GDAL GPX page](https://gdal.org/en/stable/drivers/vector/gpx.html): how one reader turns the file into layers

## Samples

None recorded yet.

## Original software

- [EasyGPS](https://www.easygps.com/), TopoGrafix: the free program by the makers of the format

It was not opened for this page.

## Related formats

- [GeoJSON](../g/geojson.md): a general format for points and lines
- [Garmin MapSource GDB and MPS](../g/garmin-mapsource.md), the older binary files of Garmin's own program.
- [GPS TrackMaker file](../g/gps-trackmaker-gtm.md) and [TomTom places](../t/tomtom-ov2.md)

## Technical specification

The root `<gpx>` has the attributes `version` and `creator`. In it stand, in this order: `<metadata>` (at most one), then any number of `<wpt>`, `<rte>` and `<trk>`, then `<extensions>` (at most one).

| Element | Meaning | Points |
|---|---|---|
| `<wpt>` | a single marked place | itself |
| `<rte>` | a route: points to pass on the way | `<rtept>` |
| `<trk>` | a recorded track, made of pieces `<trkseg>` | `<trkpt>` in each piece |

All points have the same type. `lat` and `lon` are attributes, in decimal degrees on WGS 84. Latitude runs from −90 to 90, longitude from −180 up to but not including 180. Child elements are optional: `ele` (height in metres), `time`, `magvar`, `geoidheight`, `name`, `cmt`, `desc`, `src`, `link`, `sym` (name of a symbol), `type`, `fix`, `sat`, `hdop`, `vdop`, `pdop`, `ageofdgpsdata`, `dgpsid` and `extensions`.

A new `<trkseg>` starts where recording was broken off, so no line should be drawn between two pieces.

`<metadata>` can hold `<bounds>` with `minlat`, `minlon`, `maxlat` and `maxlon`. Programs keep their own data, such as colours, in `<extensions>`, in a namespace of their own.

## Open questions and notes

None recorded yet.

## Sources

- [GPX: the GPS Exchange Format](https://www.topografix.com/gpx.asp)
- [GPX 1.1 schema documentation](https://www.topografix.com/GPX/1/1/)
- [GDAL GPX page](https://gdal.org/en/stable/drivers/vector/gpx.html)
