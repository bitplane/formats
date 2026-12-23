---
id: atari-st-colorstar-monostar
name: "Atari ST ColorSTar / MonoSTar"
also_known_as: ["ColorSTar BIL", "ColorSTar OBJ", "MonoSTar OBJ"]
kinds: ["raster"]
extensions: ["bil", "obj"]
mime_types: []
platforms: ["Atari ST/STE"]
developers: []
first_released: "?1988"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["colorSTar"]
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Atari ST ColorSTar / MonoSTar

Pictures and parts of pictures from two paint programs for the Atari ST: ColorSTar, for colour, and MonoSTar, for black and white.

## How to recognise it

There is no signature. Screens have the extension `.bil` and always 32,034 bytes, starting with two zero bytes. Parts of pictures have the extension `.obj`, which is better known for 3D models.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Screen (`.bil`) | not found | The same as a low-resolution DEGAS picture | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) |
| MonoSTar object (`.obj`) | not found | Black and white, any size | as above |
| ColorSTar object (`.obj`) | not found | 16 colours, any size | as above |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: screens .bil and objects .obj of any size |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeBil`, `DecodeObj`

## Samples

- [dexvert samples: colorSTar](https://sembiance.com/fileFormatSamples/image/colorSTar/)

## Original software

None recorded yet.

## Related formats

- [DEGAS](../d/degas-image.md): screens have the same layout as its `.pi1` files

## Technical specification

From RECOIL's source. Numbers are big-endian, 2 bytes each.

- a black and white object: width less one, height less one, the number 1, then the pixels, one bit each
- a colour object: 16 colours written as numbers in text, then width less one, height less one, the number 4 and the pixels, as in the Atari's screen memory

## Open questions and notes

- AtariUpToDate lists Colorstar as a colour paint program without a maker or date.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 13093](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13093)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeBil`, `DecodeObj`
- [AtariUpToDate: colour paint programs](https://atariuptodate.de/en/categories/paint-programs-color)
