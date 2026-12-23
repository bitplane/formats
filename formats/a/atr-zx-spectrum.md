---
id: atr-zx-spectrum
name: "ATR (ZX Spectrum)"
also_known_as: ["ZX Spectrum attributes"]
kinds: ["raster"]
extensions: ["atr"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: []
first_released: "?1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "ATR (ZX Spectrum)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["zxAtr"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# ATR (ZX Spectrum)

A picture made only of the colour squares of the ZX Spectrum, without any pixels. The Spectrum's screen has one pair of colours for each square of 8 × 8 pixels.

## How to recognise it

There is no signature. The file has 768 bytes. The extension `.atr` is better known for disk images of Atari computers.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: 768 bytes of colours over a chequer pattern |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeAtr`

## Samples

- [dexvert samples: zxAtr](https://sembiance.com/fileFormatSamples/image/zxAtr/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. There is one byte for each of the 32 × 24 squares, row by row. The byte is the same as in the computer's screen memory. RECOIL draws a chequer pattern in every square, so that both colours can be seen.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ATR_(ZX_Spectrum)), CC0
- [recoil: `recoil.fu` line 6796](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6796)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeAtr`
