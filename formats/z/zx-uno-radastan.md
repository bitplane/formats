---
id: zx-uno-radastan
name: "ZX-Uno Radastan"
also_known_as: []
kinds: ["raster"]
extensions: ["rad", "scr"]
mime_types: []
platforms: ["ZX-Uno"]
developers: []
first_released: "~2015"
date_basis: "estimate, with a sourced limit of <=2015"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["radastan"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# ZX-Uno Radastan

A picture in the Radastan mode of the ZX-Uno, a new computer that works like the [ZX Spectrum](../s/scr-zx-spectrum.md). Every pixel can have any of 16 colours, which the ZX Spectrum itself cannot do.

## How to recognise it

No signature; the size is always 6160 bytes.

## Versions and variants

None recorded. The extension is `.rad` or `.scr`.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wikipedia: ZX Spectrum graphic modes](https://en.wikipedia.org/wiki/ZX_Spectrum_graphic_modes) describes the mode

The layout comes from RECOIL.

## Samples

- [dexvert samples: radastan](https://sembiance.com/fileFormatSamples/image/radastan/)

## Original software

None found.

## Related formats

- [ZX Spectrum ULAplus](../z/zx-spectrum-ulaplus.md): the same kind of palette

## Technical specification

The picture has 128x96 pixels, each shown two wide and two high. There are two pixels in a byte, the left one in the high half. The palette follows at 6144: 16 bytes, each with three bits of green, three of red and two of blue. From [RECOIL's `recoil.fu`, line 7247](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L7247).

## Open questions and notes

None recorded yet.

## Sources

- Date: [recoil: `www/news.xml`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/www/news.xml) (RECOIL 3.2.0, 2015-01-28)
- [recoil: `recoil.fu` line 7247](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L7247)
- <https://en.wikipedia.org/wiki/ZX_Spectrum_graphic_modes>
