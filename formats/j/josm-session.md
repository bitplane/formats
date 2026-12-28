---
id: josm-session
name: "JOSM session (JOS, JOZ)"
also_known_as: ["Java OpenStreetMap Editor session"]
kinds: ["scientific or geospatial", "document, catalogue or container"]
extensions: ["jos", "joz"]
mime_types: []
platforms: ["Java"]
developers: ["JOSM project"]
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

# JOSM session (JOS, JOZ)

The open layers of JOSM, an editor for OpenStreetMap, saved so that the work can go on later. Layers can be map data, GPS tracks, pictures and notes.

## How to recognise it

A `.jos` file is XML with the root `josm-session`. A `.joz` file is a ZIP with a file `session.jos` inside.

## Versions and variants

| Ending | Content |
|---|---|
| `.jos` | only the list; the data stays in other files |
| `.joz` | the list with data, such as `layers/01/data.osm` |

The version in the root is 0.1.

## What opens it

| Program | What it does |
|---|---|
| JOSM (Java, open source) | the original program |

## Documentation

- [SessionWriter.java](https://github.com/JOSM/josm/blob/b8bb2c741524db670a50cf5bc0bd081b55e5326c/src/org/openstreetmap/josm/io/session/SessionWriter.java) and [SessionReader.java](https://github.com/JOSM/josm/blob/b8bb2c741524db670a50cf5bc0bd081b55e5326c/src/org/openstreetmap/josm/io/session/SessionReader.java), code of JOSM
- [JOSM](https://wiki.openstreetmap.org/wiki/JOSM) on the OpenStreetMap wiki

## Samples

None recorded yet.

## Original software

- [Download page of JOSM](https://josm.openstreetmap.de/wiki/Download), the present version
- [JOSM 18646](https://archive.org/details/josm-18646-setup-win), for Windows

None of them was opened for this page.

## Related formats

- [Merkaartor document (MDC)](../m/merkaartor-document.md): the same for the editor Merkaartor
- [OpenStreetMap PBF](../o/openstreetmap-pbf.md): map data of OpenStreetMap

## Technical specification

| Element | Content |
|---|---|
| `josm-session` | root, `version="0.1"` |
| `viewport` | the part of the map on the screen |
| `projection` | map projection |
| `layers` | the layers; `active` gives the number of the chosen one |

Addresses of files may be relative to the session file.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [SessionWriter.java](https://github.com/JOSM/josm/blob/b8bb2c741524db670a50cf5bc0bd081b55e5326c/src/org/openstreetmap/josm/io/session/SessionWriter.java)
- [SessionReader.java](https://github.com/JOSM/josm/blob/b8bb2c741524db670a50cf5bc0bd081b55e5326c/src/org/openstreetmap/josm/io/session/SessionReader.java)
- [JOSM](https://wiki.openstreetmap.org/wiki/JOSM)
