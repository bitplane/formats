---
id: flowdraw-plus
name: "FlowDraw Plus drawing"
also_known_as: []
kinds: ["vector"]
extensions: ["tmp"]
mime_types: []
platforms: ["DOS"]
developers: ["George Freund"]
first_released: "<=1995"
date_basis: "sourced limit: FlowDraw Plus 1.0 in a shareware list, 10 April 1995"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "extension", "samples", "reverse engineering"]
---

# FlowDraw Plus drawing

Drawings of FlowDraw Plus, a DOS shareware program by George Freund for flowcharts, diagrams and schematic drawings. It has six sizes of letters, three steps of zoom and libraries of symbols. The same author's FloDraw is older and works with symbols too.

## How to recognise it

By TrID's list, for version 1.0. The first byte is CA in hexadecimal.

| File | Starts with | Made from |
|---|---|---|
| drawing | `CA`, then `FDP10` | 5 files |
| drawing, compressed | `CA`, then `FDP10`; the text `GIF87a` occurs later | 3 files |
| template, `.tmp` | `CA`, then `DIA10` | 3 files |

TrID gives no ending for the drawings.

## Versions and variants

A drawing can be stored plain or compressed. The compressed ones have the mark of a GIF picture in them, so the author may have used GIF's way of packing for the whole page.

## What opens it

| Program | What it does |
|---|---|
| FlowDraw Plus 1.0 (DOS, closed) | the program itself |

## Documentation

No description was found.

- [TrID's definition of the drawing](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fdp-10.trid.xml), from 5 files
- [TrID's definition of the compressed drawing](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fdp-10-comp.trid.xml), from 3 files
- [TrID's definition of the template](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/t/tmp-fdp-10.trid.xml), from 3 files
- [List of files of a shareware disc](http://cd.textfiles.com/pslv4nv03/FILES.BBS), which describes both programs

## Samples

None recorded yet.

## Original software

Both packages are in the [folder of flowchart programs](http://cd.textfiles.com/pslv4nv03/WORDS/DOS/GR_FLOW/) of the shareware disc.

| Package | Date | What it is |
|---|---|---|
| [`FDPLUS10.ZIP`](http://cd.textfiles.com/pslv4nv03/WORDS/DOS/GR_FLOW/FDPLUS10.ZIP) | 10 April 1995 | FlowDraw Plus 1.0 |
| [`FLODRAW.ZIP`](http://cd.textfiles.com/pslv4nv03/WORDS/DOS/GR_FLOW/FLODRAW.ZIP) | 5 April 1994 | FloDraw 2.25, which converts to and from PCX |

Neither was opened for this page.

## Related formats

- [PCX](../p/pcx.md): what the older FloDraw converts to and from
- [ABC FlowCharter chart](../a/abc-flowcharter-chart.md): flowcharts of a Windows program

## Technical specification

The layout isn't known beyond the first six bytes.

## Open questions and notes

- Whether FloDraw wrote the same kind of file isn't known.

## Sources

- Date: [list of the shareware disc](http://cd.textfiles.com/pslv4nv03/FILES.BBS), which has version 1.0 with the date 10 April 1995
- [TrID's definition of the drawing](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fdp-10.trid.xml)
- [TrID's definition of the compressed drawing](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fdp-10-comp.trid.xml)
- [TrID's definition of the template](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/t/tmp-fdp-10.trid.xml)
