---
id: resin-printer-g-code-zip
name: "Resin printer ZIP with G-code (ChiTuBox, Klipper)"
also_known_as: ["run.gcode", "Chitubox Zip", "Klipper Zip"]
kinds: ["raster"]
extensions: ["zip"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["CBD Technology"]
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
needs: ["date", "samples", "original software"]
---

# Resin printer ZIP with G-code (ChiTuBox, Klipper)

A ZIP archive with one PNG picture per layer and a text file with the printer commands. The slicing program ChiTuBox exports it for printers that can show pictures from a memory card. UVtools writes a similar archive for printers run by the free control program Klipper.

## How to recognise it

A ZIP archive with a `.gcode` file, usually `run.gcode`, and the pictures `1.png`, `2.png` and so on.

## Versions and variants

In the Klipper kind, UVtools adds an empty mark: an entry whose name ends in `.klipper`. The names of the settings in the comments are different too, for example `MachineX` and `machineX`.

## What opens it

| Program | What it does |
|---|---|
| [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md) (C#) | reads and writes both kinds |
| [uv3dp](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/README.md) (Go) | reads and writes the kind of ChiTuBox |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ChituboxZipFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/ChituboxZipFile.cs) and [KlipperFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/KlipperFile.cs) in UVtools
- [format.go](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/czip/format.go) in uv3dp

## Samples

None recorded yet.

## Original software

ChiTuBox

## Related formats

- [Chitubox sliced model (CTB, CBDDLP)](../c/chitubox-ctb-cbddlp.md): the binary form of the same program
- [Creation Workshop and NovaMaker sliced model (CWS)](../c/creation-workshop-cws.md): another archive with pictures and commands
- [G-code (3D printing)](../g/g-code-3d-printing.md): the commands

## Technical specification

| Entry | Content |
|---|---|
| `run.gcode` | settings and commands |
| `1.png`, `2.png` … | the layers, counted from 1 |
| `preview.png`, `preview_cropping.png` | large and small picture of the model |

`run.gcode` starts with the settings as comments, one per line, in the form `;name:value`. Names in the kind of ChiTuBox are among others `machineType`, `estimatedPrintTime`, `volume`, `layerHeight`, `resolutionX`, `resolutionY`, `machineX`, `machineY`, `machineZ`, `normalExposureTime`, `bottomLayerExposureTime`, `bottomLayerCount`, `totalLayer`, `normalLayerLiftHeight`, `mirror`.

Then the commands follow. In uv3dp each layer has a line `M6054 "1.png"` that shows the picture; then the light is switched on, the program waits, and the light goes off.

## Open questions and notes

- The settings `bottomLayCount` and `bottomLayerCount` mean the same and both appear; so do `bottomLayExposureTime` and `bottomLayerExposureTime`.

## Sources

- Date: no source
- [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md) and [uv3dp](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/README.md)
- [ChituboxZipFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/ChituboxZipFile.cs)
- [KlipperFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/KlipperFile.cs)
- [format.go](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/czip/format.go)
