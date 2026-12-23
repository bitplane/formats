---
id: zx-spectrum-profi
name: "ZX Spectrum Profi"
also_known_as: []
kinds: ["raster"]
extensions: ["grf"]
mime_types: []
platforms: ["ZX Profi"]
developers: []
first_released: "~1992"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["profi"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# ZX Spectrum Profi

Pictures for the Profi, a Soviet computer of 1991 that works like the [ZX Spectrum](../s/scr-zx-spectrum.md) but can show more pixels.

## How to recognise it

The size is always 30848 bytes, and the file starts with `00 02 F0 00 04 00 80 00 01 13`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. The layout comes from RECOIL.

## Samples

- [dexvert samples: profi](https://sembiance.com/fileFormatSamples/image/profi/)

## Original software

None found.

## Related formats

- [ZX Spectrum screen](../s/scr-zx-spectrum.md)

## Technical specification

The picture has 512x240 pixels. The palette of 16 colours is at 10, one byte each, and the pixels start at 128. Each group of eight pixels has two bytes: one says which pixels are set, and one gives the two colours. From [RECOIL's `recoil.fu`, line 7274](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L7274).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 7274](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L7274)
- <https://en.wikipedia.org/wiki/List_of_ZX_Spectrum_clones>
