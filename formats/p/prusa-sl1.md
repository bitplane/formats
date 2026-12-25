---
id: prusa-sl1
name: "Prusa SL1 sliced model"
also_known_as: [".sl1", ".sl1s"]
kinds: ["raster"]
extensions: ["sl1", "sl1s"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Prusa Research"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool; library"
status: researched
needs: ["date", "samples", "mime type"]
---

# Prusa SL1 sliced model

The files that PrusaSlicer writes for the resin 3D printers Prusa SL1 and SL1S. Each is a ZIP archive with settings as text and one PNG picture per layer.

## How to recognise it

A ZIP archive with `config.ini` and PNG files whose names end in a number of five digits. PrusaSlicer adds `prusaslicer.ini`.

## Versions and variants

`sl1s` is the ending for the printer SL1S Speed.

## What opens it

| Program | What it does |
|---|---|
| [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md) (C#) | reads and writes it |
| [uv3dp](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/README.md) (Go) | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SL1File.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/SL1File.cs) in UVtools, with all keys of the settings
- [format.go](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/sl1/format.go) in uv3dp

## Samples

None recorded yet.

## Original software

PrusaSlicer

## Related formats

- [UniFormation GKone sliced model (JXS)](../u/uniformation-jxs.md): also uses `config.ini` in a ZIP archive
- [UVJ (vendor-neutral resin printer file)](../u/uvj-uv-resin-printer.md): an open relative

## Technical specification

| Entry | Content |
|---|---|
| `config.ini` | lines `key = value` for the printer |
| `prusaslicer.ini` | all settings of the slicing program |
| `<job>00000.png`, `<job>00001.png` … | the layers; `<job>` is the value of `jobDir` in `config.ini` |
| `thumbnail/thumbnail400x400.png`, `thumbnail/thumbnail800x480.png` | pictures of the model |

Important keys of `config.ini`: `action` (`print`), `jobDir`, `expTime` and `expTimeFirst` (exposure in seconds of normal layers and of the first one), `layerHeight`, `numFade` (number of layers in which the time goes from the first value to the normal one), `numFast` and `numSlow` (layers printed with fast and slow movements), `printTime`, `usedMaterial`, `materialName`, `printerModel`.

The pictures are grey. When `display_orientation` in `prusaslicer.ini` is `portrait`, UVtools turns them by 90 degrees against the clock after reading.

## Open questions and notes

UVtools keeps settings that the format has no field for as words in the notes of the resin or the printer, for example `LiftHeight_` and a number. So such words come from UVtools, not from the format.

## Sources

- Date: no source
- [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md) and [uv3dp](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/README.md)
- [SL1File.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/SL1File.cs)
- [format.go](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/sl1/format.go)
