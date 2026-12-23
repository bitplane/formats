---
id: c64-zoomatic
name: "C64 Zoomatic"
also_known_as: []
kinds: ["raster"]
extensions: ["zom"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# C64 Zoomatic

A packed picture for the Commodore 64 from the drawing program Zoomatic.

## How to recognise it

There is no signature. The extension is `.zom`.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: multicolour bitmap packed from the end |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeZom`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [KoalaPainter](../k/koalapainter.md): the picture after unpacking

## Technical specification

From RECOIL's source. The file is packed and is read from the end to the start; the last byte is the mark for repeated bytes. Unpacked, it has 10,001 bytes, the same as a KoalaPainter picture without its load address: 160 × 200 pixels with 16 colours.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 10851](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10851)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
