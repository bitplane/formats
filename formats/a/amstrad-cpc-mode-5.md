---
id: amstrad-cpc-mode-5
name: "Amstrad CPC mode 5 (CM5 + GFX)"
also_known_as: ["Mode 5"]
kinds: ["raster"]
extensions: ["cm5", "gfx"]
mime_types: []
platforms: ["Amstrad CPC"]
developers: ["Mauricio Muñoz Lucero"]
first_released: "2011"
date_basis: "sourced: the year of Mode 5 Viewer"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["amstradMode5"]
opened_by: "open tool"
status: researched
needs: ["versions"]
---

# Amstrad CPC mode 5 (CM5 + GFX)

A picture for the Amstrad CPC that uses a programmed display trick, called mode 5, to show more colours than the computer's normal modes. It is two files, one for the colours and one for the picture. The format comes from Mode 5 Viewer, a program of 2011 by Mauricio Muñoz Lucero, known as SyX.

## How to recognise it

There is no signature. The `.cm5` file is 2,049 bytes long and the `.gfx` file 18,432. Both are needed.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: colours in .cm5, bitmap in .gfx; both files needed |
| GrafX2 | opens and saves the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeCm5`
- [GrafX2: `cpcformats.c`](https://github.com/miniupnp/grafx2/blob/94b1babf194ad681c9b7ae8e4965bcdbb25ce981/src/cpcformats.c), `Load_CM5` and `Save_CM5`: a second reader and a writer, with notes on the format

## Samples

- [dexvert samples: amstradMode5](https://sembiance.com/fileFormatSamples/image/amstradMode5/)

## Original software

- [Mode 5 Viewer](https://github.com/cpcsdk/cpctools/tree/112107f012dafa88dab53cc3491f19453deacf28/resources/mode5_viewer), SyX, 2011, source for the Amstrad CPC
- [Its page at CPC-POWER](https://www.cpc-power.com/index.php?page=detail&num=12905)

## Related formats

- [Amstrad CPC screen dump](../a/amstrad-cpc-screen-dump.md): pictures in the computer's normal modes

## Technical specification

From RECOIL's source. The picture is 288 × 256 pixels in four colours, two bits per pixel, 72 bytes per row. The first colour is the same everywhere and is the first byte of the `.cm5` file. After it come 8 bytes for each row: two colours for the whole row and six for strips of 48 pixels, one after another across the row. Each colour is a number from 40 to 5F (hexadecimal).

## Open questions and notes

None recorded yet.

## Sources

- Date: [CPC-POWER, Mode 5 Viewer](https://www.cpc-power.com/index.php?page=detail&num=12905)
- [recoil: `recoil.fu` line 6253](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6253)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeCm5`
- Developer: [CPC-POWER](https://www.cpc-power.com/index.php?page=detail&num=12905) and the [notes in GrafX2](https://github.com/miniupnp/grafx2/blob/94b1babf194ad681c9b7ae8e4965bcdbb25ce981/src/cpcformats.c)
