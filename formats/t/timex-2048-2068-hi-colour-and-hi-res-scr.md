---
id: timex-2048-2068-hi-colour-and-hi-res-scr
name: "Timex 2048 / 2068 hi-colour and hi-res SCR"
also_known_as: []
kinds: ["raster"]
extensions: ["scr", "thc", "thr", "hrg"]
mime_types: []
platforms: ["Timex 2048/2068"]
developers: ["Timex Sinclair"]
first_released: "1983"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Timex 2048 / 2068 hi-colour and hi-res SCR

Screens saved from the Timex computers that were based on the [ZX Spectrum](../s/scr-zx-spectrum.md). They can show more colours or twice as many pixels across.

## How to recognise it

No signature. The size tells the kinds apart.

## Versions and variants

| Extension | Size in bytes | Picture |
|---|---|---|
| `.scr`, `.thc` | 12288 | 256x192, two colours for each 8x1 pixels |
| `.scr`, `.thr` | 12289 | 512x192, two colours in all |
| `.hrg` | 24578 | two 512x192 pictures, shown in turn |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads all of these; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

The layout comes from RECOIL. For the computer, see [Wikipedia](https://en.wikipedia.org/wiki/Timex_Sinclair_2068).

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [ZX Spectrum screen](../s/scr-zx-spectrum.md)

## Technical specification

In the many-colour kind, the pixels come first and then the colours, 6144 bytes each. In the wide kind, columns of eight pixels come in turn from the first and the second half of the pixels. The last byte sets the ink colour, and the paper has the opposite colour. The lines are in the same mixed order as on the ZX Spectrum. From [RECOIL's `recoil.fu`, line 6714](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6714).

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Timex_Sinclair_2068>
- [recoil: `recoil.fu` line 20933](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L20933)
