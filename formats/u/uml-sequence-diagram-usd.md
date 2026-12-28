---
id: uml-sequence-diagram-usd
name: "UML Sequence Diagram (USD)"
also_known_as: []
kinds: ["vector"]
extensions: ["usd"]
mime_types: []
platforms: []
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "developer", "platform", "samples", "original software", "documentation", "reverse engineering"]
---

# UML Sequence Diagram (USD)

UML sequence diagrams kept as XML. A sequence diagram shows objects as columns and the messages between them as arrows, in the order of time. Which program writes these files isn't known.

## How to recognise it

By TrID's list, from 13 files, a file starts with `<?xml version="1.0" standalone="yes" ?>`. Among the names that all of them hold are `UMLSDActBox`, `ActBoxes Num`, `Elements Num`, `Message MessType`, `ObjStart ID`, `ObjectName`, `ClassName`, `DiagramType` and `Points Num`. The list gives them in capitals; how they are spelled in the files isn't known.

[Universal Scene Description](../u/universal-scene-description.md), a format for 3D scenes, uses the same ending.

## Versions and variants

None recorded.

## What opens it

Nothing was found that says it opens these files.

## Documentation

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/u/usd.trid.xml), from 13 files

## Samples

None recorded yet.

## Original software

- [Download page of Sequence Diagram Editor](https://web.archive.org/web/20161019115109/http://www.sequencediagrameditor.com/downloads.htm), Effexis: version 1.7, a free trial for 14 days, for Windows. The page is saved, its installers are not in the web archive. That this is the program behind TrID's entry is only likely (see the notes)

It was not opened for this page.

## Related formats

- [PlantUML diagram](../p/plantuml.md): another way to write such diagrams, as text

## Technical specification

Not known beyond the names above.

## Open questions and notes

- [Sequence Diagram Editor](http://www.effexis.com/sde/) by Effexis, for Windows, could be the program: it "uses an XML file to store diagram information". Its [help](https://web.archive.org/web/20170214201832/http://www.sequencediagrameditor.com/online_documentation/systemfiletasks.htm), from 2006, speaks of system files, but neither names an ending.

## Sources

- Date: no source
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/u/usd.trid.xml)
