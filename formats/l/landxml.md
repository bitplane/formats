---
id: landxml
name: "LandXML"
also_known_as: []
kinds: ["vector", "scientific or geospatial", "3D model or scene"]
extensions: ["xml", "landxml"]
mime_types: []
platforms: []
developers: ["LandXML.org Industry Consortium"]
first_released: "2000"
date_basis: "sourced: first version of 10 July 2000, landxml.org"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# LandXML

LandXML carries the data of surveying and road building between programs: measured points, parcels of land, the course and profile of roads, terrain surfaces and pipes. It is an open XML format, made by a group of software firms.

## How to recognise it

- An XML file with the root element `LandXML` and a name space such as `http://www.landxml.org/schema/LandXML-1.2`.

## Versions and variants

| Version | Date |
|---|---|
| 0.88 | 10 July 2000 |
| 1.0 | ratified 17 July 2002 |
| 1.1 | 21 July 2006 |
| 1.2 | 29 July 2008, ratified 15 August 2008 |
| 2.0 | working draft of 20 June 2014; adds embedded pictures for surfaces and a signature |

- ISO 15143-4, on data for earth-moving machines, builds on LandXML.

## What opens it

| Program | What it does |
|---|---|
| [Total Open Station](https://github.com/totalopenstation/totalopenstation) | reads and writes the points and measurements |
| [FME](https://safe.com/) | reads and writes a part of version 1.1 (commercial) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [landxml.org](http://www.landxml.org/), the official site, with the schemas, samples and free tools.
- [Schema of version 1.2](http://www.landxml.org/schema/LandXML-1.2/LandXML-1.2.xsd), official; the layout below follows it.
- [landxml.py](https://github.com/totalopenstation/totalopenstation/blob/95fc444ce2d8f6c663f19db7754e295f621e030a/totalopenstation/formats/landxml.py), Total Open Station's reader and writer.
- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/landxml/landxml.htm), with the elements it knows.
- [Wikipedia: LandXML](https://en.wikipedia.org/wiki/LandXML), history.

## Samples

- [landxml.xml](https://github.com/totalopenstation/totalopenstation/blob/95fc444ce2d8f6c663f19db7754e295f621e030a/sample_data/landxml.xml), a small survey, in Total Open Station.
- Samples are on [landxml.org](http://www.landxml.org/).

## Original software

None recorded yet.

## Related formats

- [Geography Markup Language](../g/gml-geography-markup-language.md) and [CityGML](../c/citygml.md), other XML formats for land and buildings; [Leica IDEX](../l/leica-idex.md), an older survey format.

## Technical specification

Version 1.2. The root element must have the attributes `date`, `time` and `version`. Its main children:

| Element | Contents |
|---|---|
| `Units` | `Metric` or `Imperial`, with the units of length, area, volume, angles and so on |
| `CoordinateSystem` | name or number of the projection |
| `Project`, `Application` | what the data are for, and which program wrote them |
| `CgPoints` | points |
| `Alignments` | courses of roads and railways |
| `Parcels` | pieces of land |
| `Surfaces` | terrain |
| `PipeNetworks` | pipes and shafts |
| `PlanFeatures` | other lines of a plan |
| `Roadways`, `GradeModel` | roads and slopes |
| `Survey`, `Monuments` | measurements and marked points |

**Coordinates** are text, separated by blanks, with the northing first: `northing easting` or `northing easting elevation`. This is Y before X. A point element holds the numbers themselves or names a point of `CgPoints` in the attribute `pntRef`. Angles are in radians unless `Units` says otherwise.

**Lines.** `CoordGeom` is a chain of pieces:

| Element | Contents |
|---|---|
| `Line` | `Start`, `End` |
| `IrregularLine` | `Start`, `End` and a list of points |
| `Curve` | `Start`, `Center`, `End`, optionally `PI`, the point where the tangents meet; `rot` is `cw` or `ccw` |
| `Spiral` | `Start`, `PI`, `End`, the length, the radius at both ends (`INF` for a straight line), `rot`, and `spiType`, one of 16 kinds such as `clothoid`, `bloss` or `cubic` |
| `Chain` | names of points |

An `Alignment` has a name, a length, the station at its start and a `CoordGeom`; `Profile` gives the heights along it and `CrossSects` the cross sections.

**Surfaces.** `Definition` has the attribute `surfType`, `TIN` for triangles or `grid`. In it, `Pnts` holds the points `P`, each with an `id`, and `Faces` the faces `F`, each with three or four of these ids. A face may have the attribute `i="1"` if it is invisible, and `n` with the numbers of the neighbouring faces, counted from 1, or 0 where there is none. `SourceData` can keep the points, breaklines, contours and borders the surface was made from.

**Pipes.** A `PipeNetwork` has `Structs` (shafts) and `Pipes`. A pipe names the shafts at its ends in `refStart` and `refEnd` and holds one of `CircPipe`, `EggPipe`, `ElliPipe`, `RectPipe` or `Channel`.

**Extra data** can be added nearly anywhere as `Feature` with `Property` elements, each a `label` and a `value`.

## Open questions and notes

- The programs that read it mostly support only a part. FME, for example, reads no spirals.

## Sources

- Date and versions: [landxml.org](http://www.landxml.org/)
- [Schema of version 1.2](http://www.landxml.org/schema/LandXML-1.2/LandXML-1.2.xsd)
- [landxml.py](https://github.com/totalopenstation/totalopenstation/blob/95fc444ce2d8f6c663f19db7754e295f621e030a/totalopenstation/formats/landxml.py)
- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/landxml/landxml.htm)
- [Wikipedia: LandXML](https://en.wikipedia.org/wiki/LandXML)
