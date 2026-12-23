---
id: amstrad-cpc-mode-5
name: "Amstrad CPC mode 5 (CM5 + GFX)"
also_known_as: ["Mode 5"]
kinds: ["raster"]
extensions: ["cm5", "gfx"]
mime_types: []
platforms: ["Amstrad CPC"]
developers: []
first_released: "?2000"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["amstradMode5"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "original software"]
---

# Amstrad CPC mode 5 (CM5 + GFX)

A picture for the Amstrad CPC that uses a programmed display trick, called mode 5, to show more colours than the computer's normal modes. It is two files, one for the colours and one for the picture. The program that made them was not found.

## How to recognise it

There is no signature. The `.cm5` file is 2,049 bytes long and the `.gfx` file 18,432. Both are needed.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: colours in .cm5, bitmap in .gfx; both files needed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeCm5`

## Samples

- [dexvert samples: amstradMode5](https://sembiance.com/fileFormatSamples/image/amstradMode5/)

## Original software

None recorded yet.

## Related formats

- [Amstrad CPC screen dump](../a/amstrad-cpc-screen-dump.md): pictures in the computer's normal modes

## Technical specification

From RECOIL's source. The picture is 288 × 256 pixels in four colours, two bits per pixel, 72 bytes per row. The first colour is the same everywhere and is the first byte of the `.cm5` file. After it come 8 bytes for each row: two colours for the whole row and six for strips of 48 pixels, one after another across the row. Each colour is a number from 40 to 5F (hexadecimal).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 6253](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6253)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeCm5`
