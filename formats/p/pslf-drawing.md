---
id: pslf-drawing
name: "GE PSLF drawing"
also_known_as: ["PSLF one-line diagram", "PSLF Draw file"]
kinds: ["vector"]
extensions: ["drw"]
mime_types: []
platforms: []
developers: ["GE Energy Consulting"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "platform", "samples", "original software", "documentation", "reverse engineering"]
---

# GE PSLF drawing

One-line diagrams of electric power networks from PSLF, GE's program that simulates how power flows through them. A one-line diagram shows a network as symbols joined by single lines.

## How to recognise it

By TrID's list, from 8 files, a file starts with the text `PSLF DRAWING FILE V`, and a full stop stands at offset 20, so a version number probably follows the V.

Many other programs use the ending `.drw`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| PowerWorld Simulator 20 (Windows, closed) | opens `.drw` files of PSLF as one-line diagrams, since the patch of 10 October 2018 |
| PSLF (closed) | the program itself |

## Documentation

No description was found.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/d/drw-pslf.trid.xml), from 8 files
- [Patches of PowerWorld Simulator 20](https://www.powerworld.com/patch-releases/simulator-20): the entries of 10 October 2018 and 28 January 2019 are about reading these drawings
- [File formats of power system programs](https://electricgrids.engr.tamu.edu/file-formats/) at Texas A&M University: PSLF's other two files, `.epc` for power flow and `.dyd` for dynamics, are text
- [GE's news of 15 October 2013](https://www.ge.com/news/press-releases/ge-energy-consulting-group-upgrades-concorda-pslf-simulation-software-enhance-grid) about a new version of the program, then named Concorda PSLF

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The layout isn't known beyond the first bytes.

## Open questions and notes

- By PowerWorld's notes of 28 January 2019 a drawing holds lines of several sections, arrows for the flow on a line, and fields for the voltage of a bus.

## Sources

- Date: no source
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/d/drw-pslf.trid.xml)
- [Patches of PowerWorld Simulator 20](https://www.powerworld.com/patch-releases/simulator-20)
- [File formats of power system programs](https://electricgrids.engr.tamu.edu/file-formats/)
- [GE's news of 15 October 2013](https://www.ge.com/news/press-releases/ge-energy-consulting-group-upgrades-concorda-pslf-simulation-software-enhance-grid)
