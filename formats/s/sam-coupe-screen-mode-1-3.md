---
id: sam-coupe-screen-mode-1-3
name: "SAM Coupe SCREEN$ mode 1-3"
also_known_as: []
kinds: ["raster"]
extensions: ["ss1", "ss2", "ss3"]
mime_types: []
platforms: ["SAM Coupé"]
developers: []
first_released: "1989"
date_basis: "sourced limit: the year the computer came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["samCoupeMode1", "samCoupeMode2", "samCoupeMode3"]
opened_by: "open tool"
status: researched
needs: ["original software"]
---

# SAM Coupe SCREEN$ mode 1-3

Screens saved on the SAM Coupé, a home computer from 1989, in its first three screen modes.

## How to recognise it

No signature. The usual lengths are 7,461, 14,885 and 24,633 bytes.

## Versions and variants

| Extension | Length | Picture |
|---|---|---|
| `.ss1` | 7,461 | 256x192, two colours in each 8x8 block |
| `.ss2` | 14,885 | 256x192, two colours in each 8x1 block |
| `.ss3` | 24,633 | 512x192, four colours |

Lengths from dexvert; the files get longer when colours change part way down.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads all three; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

The layout comes from RECOIL.

## Samples

- [dexvert samples: samCoupeMode1](https://sembiance.com/fileFormatSamples/image/samCoupeMode1/)
- [dexvert samples: samCoupeMode2](https://sembiance.com/fileFormatSamples/image/samCoupeMode2/)
- [dexvert samples: samCoupeMode3](https://sembiance.com/fileFormatSamples/image/samCoupeMode3/)

## Original software

None recorded yet.

## Related formats

- [SAM Coupé Mode 4](../s/sam-coup-mode-4.md)
- [SAM Coupé interlaced](../s/sam-coupe-interlaced-ssx.md)

## Technical specification

The picture comes first, then the palette, then a list of colour changes that ends with the byte `FF`. Mode 1 uses the line order of the ZX Spectrum. Mode 3 packs four pixels in a byte. From [RECOIL's `recoil.fu`, line 8956](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L8956).

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/SAM_Coup%C3%A9>
- [recoil: `recoil.fu` line 9000](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L9000)
