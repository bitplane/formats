---
id: merkaartor-document
name: "Merkaartor document (MDC)"
also_known_as: []
kinds: ["scientific or geospatial", "vector"]
extensions: ["mdc"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Bart Vanhauwaert", "Chris Browet", "Ladislav Láska"]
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

# Merkaartor document (MDC)

The work of a session in Merkaartor, a free editor for OpenStreetMap: the map data that was loaded, the changes, and the list of layers.

## How to recognise it

XML with the root `MerkaartorDocument`.

## Versions and variants

The attribute `version` of the root is 1.2 in the current source. A template has the same form.

## What opens it

| Program | What it does |
|---|---|
| Merkaartor (Windows, macOS, Linux, free) | the original program |

## Documentation

- [MainWindow.cpp](https://github.com/openstreetmap/merkaartor/blob/04449ee36fcf00ebc45bb1b9abbf2b6343314b8b/src/MainWindow.cpp), code that loads and saves the document
- [Merkaartor](https://wiki.openstreetmap.org/wiki/Merkaartor) on the OpenStreetMap wiki

## Samples

None recorded yet.

## Original software

- [Merkaartor, source code](https://github.com/openstreetmap/merkaartor/tree/04449ee36fcf00ebc45bb1b9abbf2b6343314b8b)

## Related formats

- [JOSM session (JOS, JOZ)](../j/josm-session.md): the same for the editor JOSM
- Other formats with the same ending: [Minolta MDC (RD-175)](../m/minolta-mdc.md), [Return to Castle Wolfenstein MDC](../r/return-to-castle-wolfenstein-mdc.md)

## Technical specification

XML. The root carries `version` and `creator`; the document with its layers and the view follow inside it.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [MainWindow.cpp](https://github.com/openstreetmap/merkaartor/blob/04449ee36fcf00ebc45bb1b9abbf2b6343314b8b/src/MainWindow.cpp)
- [Merkaartor](https://wiki.openstreetmap.org/wiki/Merkaartor)
