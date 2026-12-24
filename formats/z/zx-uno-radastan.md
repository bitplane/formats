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

No signature. The size is 6160 bytes; SpectraLab also reads files of 6144 and 6176 bytes.

## Versions and variants

| Size | What is inside | Source |
|---|---|---|
| 6160 | pixels and a palette of 16 bytes, for the ZX-Uno | RECOIL, SpectraLab |
| 6144 | pixels only | SpectraLab |
| 6176 | pixels and a palette of 32 bytes, for the ZX Spectrum Next | SpectraLab |

The extension is `.rad` or `.scr`. SpectraLab also takes `.slr`, the ending of the [ZX Spectrum Next's](../z/zx-spectrum-next-screenshot.md) low-resolution screens.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads the 6160-byte kind; no writing |
| [SpectraLab](https://github.com/Bedazzle/SpectraLab) | viewer and editor in the browser; reads all three |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wikipedia: ZX Spectrum graphic modes](https://en.wikipedia.org/wiki/ZX_Spectrum_graphic_modes) describes the mode

- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md): the three sizes and the pixels
- [RECOIL's `recoil.fu`, line 7247](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L7247): a reader

## Samples

- [dexvert samples: radastan](https://sembiance.com/fileFormatSamples/image/radastan/)

## Original software

None found.

## Related formats

- [ZX Spectrum ULAplus](../z/zx-spectrum-ulaplus.md): the same kind of palette

## Technical specification

The picture has 128x96 pixels, each shown two wide and two high. There are two pixels in a byte, the left one in the high half. The palette follows at 6144: 16 bytes, each with three bits of green, three of red and two of blue. From [RECOIL's `recoil.fu`, line 7247](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L7247).

The rows are in plain order from the top, 64 bytes each. In the 32-byte palette a colour has two bytes: bits 5 to 7 of the first are red, 2 to 4 green, 0 and 1 the upper bits of blue, and bit 0 of the second is the lowest bit of blue (SpectraLab).

## Open questions and notes

None recorded yet.

## Sources

- Date: [recoil: `www/news.xml`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/www/news.xml) (RECOIL 3.2.0, 2015-01-28)
- [recoil: `recoil.fu` line 7247](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L7247)
- <https://en.wikipedia.org/wiki/ZX_Spectrum_graphic_modes>
- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md)
