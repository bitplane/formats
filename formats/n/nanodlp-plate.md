---
id: nanodlp-plate
name: "NanoDLP plate archive"
also_known_as: [".nanodlp"]
kinds: ["raster"]
extensions: ["nanodlp"]
mime_types: []
platforms: ["Raspberry Pi", "Windows", "Linux", "macOS"]
developers: ["NanoDLP"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# NanoDLP plate archive

A resin print ("plate") exported from NanoDLP, a control program for resin 3D printers: a ZIP archive with one PNG picture per layer and several settings files in JSON.

## How to recognise it

A ZIP archive with `meta.json`, `slicer.json`, `plate.json` and `profile.json`.

## Versions and variants

Files for one-colour screens may have packed pictures: RGB with a third of the width, where each colour part is one pixel of the screen. UVtools calls that kind `rgb.nanodlp`, a name of its own.

## What opens it

| Program | What it does |
|---|---|
| [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md) (C#) | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NanoDLPFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/NanoDLPFile.cs) in UVtools, with all keys

## Samples

None recorded yet.

## Original software

- [NanoDLP](https://www.nanodlp.com/), for the Raspberry Pi, Windows, Linux and macOS, at the site of its maker

## Related formats

- [Prusa SL1 sliced model](../p/prusa-sl1.md): another ZIP archive with pictures
- [Resin printer ZIP with G-code (ChiTuBox, Klipper)](../r/resin-printer-g-code-zip.md): other ZIP archives with layer pictures

## Technical specification

| Entry | Content |
|---|---|
| `meta.json` | version of the format (2 in what UVtools writes), program and system |
| `slicer.json` | settings of the slicing: size in pixels, layer thickness, size of a pixel, smoothing, limits of the model |
| `plate.json` | the print: number of layers, times, used area, corrections for single layers |
| `profile.json` | settings for the resin: exposure, bottom exposure and number of bottom layers, waits, lift height |
| `override.json`, `info.json` | further data; `info.json` belongs to the layers |
| `1.png`, `2.png` … | the layers, counted from 1 |
| `plate.stl` | the model, may be missing |
| `3d.png`, `3d.png.meta` | picture of the model and data about it |

What other programs call bottom layers is called "support" in the keys, for example `SupportCureTime` and `SupportLayerNumber`.

## Open questions and notes

No second reader has been compared.

## Sources

- Date: no source
- [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md)
- [NanoDLPFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/NanoDLPFile.cs)
- Developer and platforms: [site of NanoDLP](https://www.nanodlp.com/), which names no person
