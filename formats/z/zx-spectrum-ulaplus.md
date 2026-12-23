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
| `.tcu` | 12352 | a pair of colours for 8x1 pixels, as on the [Timex computers](../t/timex-2048-2068-hi-colour-and-hi-res-scr.md) |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads both; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ULAplus website](https://web.archive.org/web/20130525123838/https://sites.google.com/site/ulaplus/) (archived)

The layout comes from RECOIL.

## Samples

None recorded yet.

## Original software

- [ZX-Paintbrush](https://sourcesolutions.itch.io/zx-paintbrush) comes with Image2ULAplus, a program for making ULAplus pictures

## Related formats

- [ZX Spectrum screen](../s/scr-zx-spectrum.md)
- [ZX-Uno Radastan](../z/zx-uno-radastan.md): another mode with the same kind of palette

## Technical specification

The file is a normal screen of 256x192 pixels, followed by 64 bytes. Each byte is a colour with three bits of green, three of red and two of blue. From [RECOIL's `recoil.fu`, line 20933](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L20933).

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://web.archive.org/web/20130525123838/https://sites.google.com/site/ulaplus/>
- [recoil: `recoil.fu` line 20933](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L20933)
- <https://web.archive.org/web/20130525123838/https://sites.google.com/site/ulaplus/>
