---
id: zx-spectrum-ulaplus
name: "ZX Spectrum ULAplus"
also_known_as: []
kinds: ["raster"]
extensions: ["scr", "tcu"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: []
first_released: "<=2011"
date_basis: "sourced limit: first hardware, February 2011"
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

# ZX Spectrum ULAplus

A [ZX Spectrum screen](../s/scr-zx-spectrum.md) with a palette of 64 colours added at the end. ULAplus is a replacement for the graphics chip of the ZX Spectrum. Emulators and newer copies of the computer support it.

## How to recognise it

No signature; only the size: 6976 bytes for `.scr`, and 12352 bytes for `.tcu`.

## Versions and variants

| Extension | Size | Picture |
|---|---|---|
| `.scr` | 6976 | a pair of colours for 8x8 pixels |
| `.tcu`, `.scr` | 12352 | a pair of colours for 8x1 pixels, as on the [Timex computers](../t/timex-2048-2068-hi-colour-and-hi-res-scr.md) |
| `.mlt` | 12352 | the same, but the rows of colours are in plain order; see [Multicolor](../m/multicolor.md) |
| `.scr` (ULANext) | 6945 to 7427 | the mode of the ZX Spectrum Next, with up to 257 colours; see below |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads both; no writing |
| [SpectraLab](https://github.com/Bedazzle/SpectraLab) | viewer and editor in the browser; reads the 6,976-byte `.scr` and the ULANext kinds |
| [zx-image](https://github.com/moroz1999/zx-image) | turns the 6,976-byte kind into PNG or GIF |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ULAplus website](https://web.archive.org/web/20130525123838/https://sites.google.com/site/ulaplus/) (archived)

- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md): the palette, how a block picks its colours, and the ULANext kinds
- [RECOIL's `recoil.fu`, line 20933](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L20933): a reader

## Samples

None recorded yet.

## Original software

- [ZX-Paintbrush](https://sourcesolutions.itch.io/zx-paintbrush) comes with Image2ULAplus, a program for making ULAplus pictures

## Related formats

- [ZX Spectrum screen](../s/scr-zx-spectrum.md)
- [ZX-Uno Radastan](../z/zx-uno-radastan.md): another mode with the same kind of palette

## Technical specification

The file is a normal screen of 256x192 pixels, followed by 64 bytes. Each byte is a colour: bits 5 to 7 green, 2 to 4 red, 0 and 1 blue. From [RECOIL's `recoil.fu`, line 20933](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L20933).

The 64 colours are four groups of 16. Bits 6 and 7 of a block's colour byte, which mean bright and flash on the old computer, give the group. In a group, colours 0 to 7 are for the pixels that are 1 (ink, bits 0 to 2) and 8 to 15 for the pixels that are 0 (paper, bits 3 to 5). Nothing flashes.

### ULANext

From SpectraLab's guide. After the normal 6,912 bytes comes one byte, the mask: it tells which bits of a colour byte are for the ink. The bits above them are for the paper. Then come the ink colours, as many as those bits can count, and then the paper colours. A colour has two bytes, with bits 5 to 7 of the first for red, 2 to 4 for green, 0 and 1 for blue, and bit 0 of the second as the lowest bit of blue; or only the first of these bytes.

| Mask | Ink colours | Paper colours | Size with 2 bytes a colour | With 1 byte |
|---|---|---|---|---|
| `01` | 2 | 128 | 7173 | 7043 |
| `03` | 4 | 64 | 7049 | 6981 |
| `07` | 8 | 32 | 6993 | 6953 |
| `0F` | 16 | 16 | 6977 | 6945 |
| `1F` | 32 | 8 | 6993 | 6953 |
| `3F` | 64 | 4 | 7049 | 6981 |
| `7F` | 128 | 2 | 7173 | 7043 |
| `FF` | 256 | 1 | 7427 | 7170 |

The guide itself gives 7426 for the last kind with 2 bytes, but 6,912 + 1 + 257 × 2 is 7427.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://web.archive.org/web/20130525123838/https://sites.google.com/site/ulaplus/>
- [recoil: `recoil.fu` line 20933](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L20933)
- <https://web.archive.org/web/20130525123838/https://sites.google.com/site/ulaplus/>
- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md)
