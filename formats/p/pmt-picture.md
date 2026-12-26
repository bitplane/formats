---
id: pmt-picture
name: "PMT picture"
also_known_as: ["PMT"]
kinds: ["raster"]
extensions: ["pmt"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: "<=1995"
date_basis: "sourced limit: PICsv at Vector"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "reverse engineering", "developer"]
---

# PMT picture

A picture format known only from the page of a Japanese converter for DOS, which reads it beside BMP, RGB, Q0 and DJP.

## How to recognise it

Only the name PMT is known, most likely the ending as well.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [PICsv](https://www.vector.co.jp/soft/dos/art/se016848.html) by Masafumi Kitamura (DOS, closed) | reads the plain kind and writes [PIC](../p/pic-yanagisawa.md) |

## Documentation

No description was found.

- [PICsv at Vector](https://www.vector.co.jp/soft/dos/art/se016848.html), in Japanese

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [DJP picture](../d/djp.md): read by the same converter
- [Q0](../q/q0.md): read by the same converter

## Technical specification

Plain data without packing, by the page of PICsv.

## Open questions and notes

- Which program it comes from

## Sources

- Date: [PICsv 0.80 at Vector](https://www.vector.co.jp/soft/dl/dos/art/se016848.html), whose file `picsv080.lzh` is of 20 March 1995
- [PICsv at Vector](https://www.vector.co.jp/soft/dos/art/se016848.html)
