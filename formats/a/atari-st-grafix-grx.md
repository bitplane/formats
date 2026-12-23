---
id: atari-st-grafix-grx
name: "Atari ST Grafix GRX"
also_known_as: ["GRXP"]
kinds: ["raster"]
extensions: ["grx"]
mime_types: []
platforms: ["Atari ST/STE"]
developers: []
first_released: "?1992"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["grafixGRX"]
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Atari ST Grafix GRX

A picture for the Atari ST and later Atari computers in 2 to 256 colours, from a program that RECOIL calls Grafix.

## How to recognise it

The file starts `GRXP 01 01`, that is, four letters and two bytes with the value 1.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: header GRXP, 1 to 8 planes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeGrx`

## Samples

- [dexvert samples: grafixGRX](https://sembiance.com/fileFormatSamples/image/grafixGRX/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. Numbers are big-endian.

| Offset | Size | Content |
|---|---|---|
| 0 | 6 | `GRXP`, 1, 1 |
| 28 | 2 | 1 if packed, 0 if not |
| 30 | 4 | width and height |
| 34 | 2 | number of colours: 2, 4, 16 or 256 |
| 36 | | palette |
| 1,574 | 4 | size of the picture in memory |
| 1,578 | 8 | sizes of the two packed halves |
| 1,586 | | the picture, in bit planes |

A packed picture is packed in two halves.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 13387](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13387)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeGrx`
