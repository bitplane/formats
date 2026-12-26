---
id: meta-software-design-diagram
name: "Meta Software Design diagram"
also_known_as: ["DSD", "MetaDesign"]
kinds: ["vector"]
extensions: ["dsd"]
mime_types: []
platforms: ["Windows"]
developers: ["Meta Software"]
first_released: "<=1987"
date_basis: "sourced limit: version 2.00A"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "reverse engineering"]
---

# Meta Software Design diagram

Diagrams of Design, a program for Windows 2 by Meta Software of Cambridge, Massachusetts. It draws flowcharts and organisation charts. Later it was called MetaDesign, and there were special versions such as Design/IDEF.

## How to recognise it

The file starts with 0F 00 (hexadecimal), by TrID's list. From offset 3 come the bytes 00 00 00 0A 00 00 00 64 00 00 00 03 00 18 00 00 00 00 00 00 00 01 00 01 00 01 00 01.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Design, MetaDesign (Windows, closed) | the program itself |

## Documentation

No description was found.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/d/dsd-msd.trid.xml), from 5 files
- [WinWorld](https://winworldpc.com/product/meta-software-design): the program and its other versions

## Samples

None recorded yet.

## Original software

- [Design 2.00A](https://winworldpc.com/product/meta-software-design) (1987) at WinWorld
- [MetaDesign 4.0](https://archive.org/details/metadesign-40) and [Design/IDEF](https://archive.org/details/design-idef-mswin) at the Internet Archive

They were not opened for this page.

## Related formats

- [ABC FlowCharter chart](../a/abc-flowcharter-chart.md): charts of a rival

## Technical specification

The numbers at the start seem to have the high byte first, unlike most Windows files: 10, 100, 3, 24 and then ones. The program may have come from another kind of computer. That is a guess.

Nothing else is known.

## Open questions and notes

None recorded yet.

## Sources

- Date: [WinWorld](https://winworldpc.com/product/meta-software-design), which dates version 2.00A to 1987
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/d/dsd-msd.trid.xml)
