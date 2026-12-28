---
id: opus-i-drawing
name: "Opus I drawing"
also_known_as: ["ODF"]
kinds: ["vector"]
extensions: ["odf"]
mime_types: []
platforms: ["Windows"]
developers: ["Roykore Software"]
first_released: "<=1988"
date_basis: "sourced limit: version 2.04"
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

# Opus I drawing

Drawings of Opus I, a program for Windows 2 that ties a drawing to a database: a click on a part of the picture shows what is stored about it. Its maker called this "HyperGraphics". The ending `.odf` has nothing to do with the later OpenDocument.

## How to recognise it

The file starts with `ROI`, and byte 4 is zero. At offset 511 stand four zero bytes and then `O?PORIK<`, by TrID's list.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Opus I (Windows, closed) | the program itself |

## Documentation

No description was found.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/o/odf-opus1.trid.xml), from 45 files
- [WinWorld](https://winworldpc.com/product/opus-i): what the program is
- [Windows Shopping](https://archive.org/details/bitsavers_microsoftbpingMay88_9576227), brochure by Microsoft of May 1988, with a page on the program: "over 30,000 licenses already sold", and a free demo disk

## Samples

None recorded yet.

## Original software

- [Opus I 2.04](https://winworldpc.com/product/opus-i) (1988) at WinWorld

It was not opened for this page.

## Related formats

- [Instant ORGcharting! chart](../i/instant-orgcharting-chart.md): a later program by the same maker

## Technical specification

Only the start is known. All 45 files that TrID saw have the same names of figures in them, such as `AIRPLANE`, `STAR`, `PC`, `FACE`, `SAILBOAT` and `HOUSE`. So a list of ready-made figures is probably part of every file.

## Open questions and notes

None recorded yet.

## Sources

- Date: [WinWorld](https://winworldpc.com/product/opus-i), which dates version 2.04 to 1988
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/o/odf-opus1.trid.xml)
- [Windows Shopping, May 1988](https://archive.org/details/bitsavers_microsoftbpingMay88_9576227)
