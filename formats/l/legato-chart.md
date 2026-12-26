---
id: legato-chart
name: "Legato and IBM Works chart"
also_known_as: ["Footprint Works chart", "LCH"]
kinds: ["vector"]
extensions: ["lch"]
mime_types: []
platforms: ["OS/2", "Windows"]
developers: ["IBM"]
first_released: "<=1992"
date_basis: "sourced limit: Legato 1.0 for Windows"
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

# Legato and IBM Works chart

Charts of an office suite for OS/2 and Windows that had three names. IBM in Britain made it as Legato. It became Footprint Works, and then IBM Works, which came with the BonusPak of OS/2. It has a word processor, a spreadsheet, a database, reports and charts.

## How to recognise it

Two kinds are known, by TrID's list:

| Program | Start |
|---|---|
| Legato | `LEGATO`, then zeros, and A8 01 (hexadecimal) at 36 |
| Footprint Works and IBM Works | `MicroBurst`, and a zero and `CH` at 15 |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Legato, Footprint Works, IBM Works (OS/2 and Windows, closed) | the programs themselves |

## Documentation

No description was found.

- [TrID's definition of the older chart](https://mark0.net/soft-trid-deflist-l.html), `lch-legato.trid.xml` in its pack of definitions, from 3 files
- [TrID's definition of the newer chart](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/l/lch-fp-works.trid.xml), from 2 files
- [WinWorld](https://winworldpc.com/product/legato): the history of the program

## Samples

None recorded yet.

## Original software

- [Legato 0.9g and 1.0 for Windows](https://winworldpc.com/product/legato) (1991 and 1992) at WinWorld
- [BonusPak of OS/2 3](https://archive.org/details/bonuspakcd) at the Internet Archive. WinWorld says that IBM Works came with the OS/2 bonus packs

They were not opened for this page.

## Related formats

- [Lotus 1-2-3 Chart](../l/lotus-1-2-3-chart.md): charts of another spreadsheet of those years

## Technical specification

Only the first bytes are known.

## Open questions and notes

None recorded yet.

## Sources

- Date: [WinWorld](https://winworldpc.com/product/legato), which dates version 1.0 for Windows to 1992
- [TrID's definition of the older chart](https://mark0.net/soft-trid-deflist-l.html), `lch-legato.trid.xml` in its pack of definitions
- [TrID's definition of the newer chart](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/l/lch-fp-works.trid.xml)
