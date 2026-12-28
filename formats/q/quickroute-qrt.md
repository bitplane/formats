---
id: quickroute-qrt
name: "QuickRoute document (QRT)"
also_known_as: ["QRTX"]
kinds: ["scientific or geospatial", "raster"]
extensions: ["qrt", "qrtx"]
mime_types: []
platforms: ["Windows"]
developers: ["Mats Troeng", "Jörgen Ohlin"]
first_released: ""
date_basis: "no source"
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

# QuickRoute document (QRT)

A scanned orienteering map with the runner's GPS track fitted onto it. It is made with QuickRoute and keeps the picture of the map, the route, the laps and the settings.

## How to recognise it

Starts with `00 01 00 00 00 FF FF FF FF 01 00 00 00 00 00 00`. That is the start of any file that .NET wrote with its BinaryFormatter, so look for `QuickRoute.BusinessEntities` after it.

## Versions and variants

| File | What it is |
|---|---|
| `.qrt` | the document, as described for QuickRoute 2.4 |
| `.qrt` as XML | starts with `<QuickRoute>` and `<Route>` |
| JPEG | a finished map picture with the route data inside |
| `.qrtx` | new format of QuickRoute2 |

## What opens it

| Program | What it does |
|---|---|
| [QuickRoute](https://github.com/matstroeng/quickroute/tree/a51c889be54e5eeecbce702995091e3dd222b28b) (Windows, open) | the original program |
| [FastRoute](https://github.com/Vikvoch/FastRoute/tree/d1880f30b2d688f706c4284dda3100b45e180152) (C++, open) | reads and writes `.qrt` and the JPEG files |
| [QuickRoute2](https://github.com/ikanakova/QuickRoute2/tree/d334c39a809cbc035742d76ed8c2c69a0cbcbd69) (Windows and Linux, open) | opens `.qrt`, saves `.qrtx` |

## Documentation

- [QuickRoute file formats](https://github.com/Vikvoch/FastRoute/blob/d1880f30b2d688f706c4284dda3100b45e180152/docs/qrt-format.md), part of FastRoute: made from the source and four real files
- [QuickRoute2](https://github.com/ikanakova/QuickRoute2/tree/d334c39a809cbc035742d76ed8c2c69a0cbcbd69)

## Samples

None recorded yet.

## Original software

- [QuickRoute](https://github.com/matstroeng/quickroute/tree/a51c889be54e5eeecbce702995091e3dd222b28b): the source

## Related formats

- [GPS Exchange Format](../g/gpx.md): a usual source of the track

## Technical specification

- A `.qrt` file is the whole document as .NET stores its objects (MS-NRBF).
- The first records name the libraries `QuickRoute.BusinessEntities` and `PowerCollections`, with their versions.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [QuickRoute file formats](https://github.com/Vikvoch/FastRoute/blob/d1880f30b2d688f706c4284dda3100b45e180152/docs/qrt-format.md)
- [QuickRoute2](https://github.com/ikanakova/QuickRoute2/tree/d334c39a809cbc035742d76ed8c2c69a0cbcbd69)
