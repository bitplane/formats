---
id: aixm
name: "Aeronautical Information Exchange Model"
also_known_as: ["AIXM", "AIXM-Snapshot"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["xml"]
mime_types: []
platforms: []
developers: ["EUROCONTROL"]
first_released: "1999"
date_basis: "sourced: first schema, version 2.1, Wikipedia"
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

# Aeronautical Information Exchange Model

AIXM is the XML format in which aviation authorities exchange what pilots' charts show: airspaces, airfields and runways, radio beacons, routes and obstacles. EUROCONTROL made it, later together with the American FAA and NGA.

## How to recognise it

- XML. Up to version 4.5 the root element is `AIXM-Snapshot` for a full set of data. From 5.0 on the files are GML.

## Versions and variants

| Version | Year | What is said about it |
|---|---|---|
| 2.1 | 1999 | first schema |
| 3.3 | 2002 | |
| 4.0 | 2004 | |
| 4.5 | 2005 | update of 3.3, for the European AIS Database; still in use |
| 5.0, 5.1, 5.1.1, 5.2 | later | rebuilt with UML and [Geography Markup Language](../g/gml-geography-markup-language.md); each object has its own time line |

- OFMX, the format of the project Open FlightMaps, is a dialect of version 4.5.

## What opens it

| Program | What it does |
|---|---|
| [aixm](https://github.com/svoop/aixm) | writes version 4.5 and OFMX (a library for Ruby) |
| [FME](https://safe.com/) | reads and writes 4.5 and 5 (commercial) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [aixm.aero](https://aixm.aero/), the official site, with a [page on version 4.5](https://aixm.aero/page/aixm-45).
- Schemas of version 4.5, by EUROCONTROL under a BSD licence, in the library aixm: [Snapshot](https://github.com/svoop/aixm/blob/8ca0d961f2c768d1e5898b3eab1cb52c27e84bdb/schemas/aixm/4.5/AIXM-Snapshot.xsd), [Features](https://github.com/svoop/aixm/blob/8ca0d961f2c768d1e5898b3eab1cb52c27e84bdb/schemas/aixm/4.5/AIXM-Features.xsd), [DataTypes](https://github.com/svoop/aixm/blob/8ca0d961f2c768d1e5898b3eab1cb52c27e84bdb/schemas/aixm/4.5/AIXM-DataTypes.xsd).
- [arc.rb](https://github.com/svoop/aixm/blob/8ca0d961f2c768d1e5898b3eab1cb52c27e84bdb/lib/aixm/component/geometry/arc.rb), [circle.rb](https://github.com/svoop/aixm/blob/8ca0d961f2c768d1e5898b3eab1cb52c27e84bdb/lib/aixm/component/geometry/circle.rb) and [border.rb](https://github.com/svoop/aixm/blob/8ca0d961f2c768d1e5898b3eab1cb52c27e84bdb/lib/aixm/component/geometry/border.rb), which write the edges of an airspace.
- [FME's page on version 4.5](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/aixm/aixm.htm).
- [Wikipedia: AIXM](https://en.wikipedia.org/wiki/AIXM), history.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Geography Markup Language](../g/gml-geography-markup-language.md), the base of version 5.

## Technical specification

Version 4.5. The root element `AIXM-Snapshot` has four required attributes: `version`, `origin` (who sent it), `created` and `effective` (the moment for which the data are valid). In it stand, in any order, elements with three-letter names, one per object:

| Element | Object |
|---|---|
| `Org` | authority |
| `Ahp`, `Rwy` | airfield, runway |
| `Vor`, `Ndb`, `Dpn` | radio beacons, named point |
| `Ase`, `Abd` | airspace, its border |
| `Gbr` | border of a country or the like |
| `Rte`, `Rsg` | route, piece of a route |
| `Obs` | obstacle |

Each object starts with an element named after it with `Uid` at the end, for example `AseUid`. It holds the fields that identify the object, and other objects point to it by repeating it.

**Coordinates.** Latitude and longitude are written as text without separators, with a letter at the end: `DDMMSS.ssN`, `DDMM.mmN` or `DD.ddN`, and three digits of degrees for the longitude. `codeDatum` names the datum, `WGE` for WGS 84.

**Border of an airspace.** `Abd` holds the airspace's `AseUid` and then either one `Circle` or a list of `Avx`. A `Circle` has a centre (`geoLatCen`, `geoLongCen`) and a radius with its unit. Each `Avx` is a point (`geoLat`, `geoLong`) and says in `codeType` how the border goes on from there to the next point; the border is always closed:

| `codeType` | Way to the next point |
|---|---|
| `GRC` | great circle |
| `RHL` | rhumb line, with constant compass direction |
| `CWA`, `CCA` | clockwise or anticlockwise arc about the centre in `geoLatArc` and `geoLongArc` |
| `FNT` | along a geographical border, which is named in `GbrUid` |
| `ABE`, `OTHER` | allowed by the schema without an explanation |
| `CIR` | circle; no longer to be used since version 4.0 |

The points of a `Gbr` are elements `Gbv` with the same kind of fields. The library aixm writes a circle as a single `CWA` point due north of the centre. The heights between which an airspace applies are fields of `Ase`.

## Open questions and notes

- The geometry of version 5 is not described here; it follows GML 3.2.1.

## Sources

- Date and versions: [Wikipedia: AIXM](https://en.wikipedia.org/wiki/AIXM), [aixm.aero on version 4.5](https://aixm.aero/page/aixm-45)
- [aixm.aero](https://aixm.aero/)
- [Snapshot](https://github.com/svoop/aixm/blob/8ca0d961f2c768d1e5898b3eab1cb52c27e84bdb/schemas/aixm/4.5/AIXM-Snapshot.xsd)
- [Features](https://github.com/svoop/aixm/blob/8ca0d961f2c768d1e5898b3eab1cb52c27e84bdb/schemas/aixm/4.5/AIXM-Features.xsd)
- [DataTypes](https://github.com/svoop/aixm/blob/8ca0d961f2c768d1e5898b3eab1cb52c27e84bdb/schemas/aixm/4.5/AIXM-DataTypes.xsd)
- [arc.rb](https://github.com/svoop/aixm/blob/8ca0d961f2c768d1e5898b3eab1cb52c27e84bdb/lib/aixm/component/geometry/arc.rb)
- [circle.rb](https://github.com/svoop/aixm/blob/8ca0d961f2c768d1e5898b3eab1cb52c27e84bdb/lib/aixm/component/geometry/circle.rb)
- [border.rb](https://github.com/svoop/aixm/blob/8ca0d961f2c768d1e5898b3eab1cb52c27e84bdb/lib/aixm/component/geometry/border.rb)
- [FME's page on version 4.5](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/aixm/aixm.htm)
