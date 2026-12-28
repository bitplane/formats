---
id: microsoft-mappoint
name: "Microsoft MapPoint, Streets & Trips and AutoRoute map (PTM, EST, AXE)"
also_known_as: ["MapPoint map", "Streets & Trips map", "AutoRoute map", "Pocket Streets map"]
kinds: ["scientific or geospatial", "document, catalogue or container"]
extensions: ["ptm", "ptt", "est", "stt", "axe", "axt", "mps"]
mime_types: []
platforms: ["Windows", "Pocket PC"]
developers: ["Microsoft"]
first_released: "<=2000"
date_basis: "sourced limit: [Microsoft MapPoint on Wikipedia](https://en.wikipedia.org/wiki/Microsoft_MapPoint), first version of MapPoint; AutoRoute is older"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["specification", "versions"]
---

# Microsoft MapPoint, Streets & Trips and AutoRoute map (PTM, EST, AXE)

Maps saved by three related programs of Microsoft: MapPoint for offices, Streets & Trips for North America and AutoRoute for Europe. The file keeps routes, pushpins, drawings and the part of the map shown. The road map itself stays with the program.

## How to recognise it

`.ptm`, `.est` and `.axe` files are OLE compound files and start with `D0 CF 11 E0 A1 B1 1A E1`. TrID found streams with the names Contents, Journey and Highlights in `.est` files.

A map for Pocket Streets (`.mps`) of the 2004 version has the text `MS Pstreets - V8.` at 27.

## Versions and variants

| Program | Map | Template |
|---|---|---|
| MapPoint | `.ptm` | `.ptt` |
| Streets & Trips | `.est` | `.stt` |
| AutoRoute | `.axe` | `.axt`, only from a list of endings |
| Pocket Streets, for small computers | `.mps` | |

The layout changed with each version, and an older version cannot open files of a newer one. MapPoint opens `.est` and `.axe`; the other two do not open `.ptm`.

## What opens it

| Program | What it does |
|---|---|
| MapPoint, Streets & Trips, AutoRoute (Windows, closed) | the original programs; the last versions came in 2012 and sales ended on 31 December 2014 |
| Maptitude (Windows, closed) | opens `.ptm`, `.est` and `.axe` |

## Documentation

- [MapPoint information](http://wa8lmf.net/aprs/MapPoint_Info.htm) by WA8LMF: endings and which program opens what
- [Questions about MapPoint 2013](https://spatialpoint.com/wp-content/uploads/2013/10/FAQ-BaseMP-2013-FAQ-CLM-20140423.pdf), SpatialPoint: endings of the maps and templates
- [Opening MapPoint files in Maptitude](https://www.caliper.com/maptitude/solutions/mappoint-ptm-file-viewer-alternative.htm), Caliper
- [Microsoft AutoRoute on Wikipedia](https://en.wikipedia.org/wiki/Microsoft_AutoRoute)
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-e.html)

## Samples

- [MapPoint 2004](https://archive.org/details/microsoft-mappoint-2004-north-american-maps-x09-62389), 2003: maps such as `Sales.ptm` in `MapPoint/MSMap/PFiles/MSMap/Samples` of disc 1, and a template `.ptt` (not opened)
- [MapPoint 2001](https://archive.org/details/microsoft-mappoint-2001-english-north-america): the template `MSMap/PFiles/MSMap/Template/NewMap.ptt` of January 2000 on `CD1.iso` (not opened)

## Original software

- [MapPoint 2001](https://archive.org/details/microsoft-mappoint-2001-english-north-america), Microsoft, 2000, for Windows
- [MapPoint 2004](https://archive.org/details/microsoft-mappoint-2004-north-american-maps-x09-62389), 2003, for Windows
- [Streets & Trips 2001](https://archive.org/details/Microsoft_Streets_and_Trips_2001_Microsoft_X05-38338_2000), 2000, for Windows

None of them was opened for this page.

## Related formats

- [Polynomial Texture Map (PTM)](../p/polynomial-texture-map.md) uses `.ptm` for something else
- [Garmin MapSource GDB and MPS](../g/garmin-mapsource.md) uses `.mps` for something else

## Technical specification

Not published. The outer shell is the OLE compound file of Microsoft.

## Open questions and notes

- AutoRoute began in 1988 with the company NextBase. How the files of these early versions look is not known here.

## Sources

- [MapPoint information](http://wa8lmf.net/aprs/MapPoint_Info.htm)
- [Questions about MapPoint 2013](https://spatialpoint.com/wp-content/uploads/2013/10/FAQ-BaseMP-2013-FAQ-CLM-20140423.pdf)
- [Opening MapPoint files in Maptitude](https://www.caliper.com/maptitude/solutions/mappoint-ptm-file-viewer-alternative.htm)
- [Microsoft AutoRoute on Wikipedia](https://en.wikipedia.org/wiki/Microsoft_AutoRoute)
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-e.html)
