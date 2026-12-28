---
id: creation-workshop-cws
name: "Creation Workshop and NovaMaker sliced model (CWS)"
also_known_as: [".cws", "NovaMaker CWS", "Wanhao Workshop"]
kinds: ["raster"]
extensions: ["cws"]
mime_types: []
platforms: []
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "developer", "samples"]
---

# Creation Workshop and NovaMaker sliced model (CWS)

A ZIP archive for resin 3D printers with one PNG picture per layer and the printer commands as text. The program Creation Workshop, its version for Wanhao printers and the program NovaMaker use this form, with small differences.

## How to recognise it

A ZIP archive with one `.gcode` file and numbered PNG files next to it. With NovaMaker there is also `slice.conf`; the Creation Workshop form has `manifest.xml` instead.

## Versions and variants

| Kind | Mark | Pictures |
|---|---|---|
| NovaMaker | `slice.conf` | grey, or packed (below) |
| Creation Workshop, Wanhao Workshop | `manifest.xml`, and a file ending in `.slicing` | colour with 32 bits per pixel, as UVtools writes them |

Printers with one-colour screens such as the Nova Bene4 Mono, Elfin2 Mono SE and Whale take packed pictures: an RGB picture with a third of the width, in which each colour part is one pixel of the screen, in the order blue, green, red. UVtools calls these `rgb.cws`, and the Creation Workshop form `xml.cws`. Both are names of its own.

## What opens it

| Program | What it does |
|---|---|
| [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md) (C#) | reads and writes these kinds |
| [uv3dp](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/README.md) (Go) | reads and writes the form without `manifest.xml` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CWSFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/CWSFile.cs) in UVtools
- [format.go](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/cws/format.go) in uv3dp

## Samples

None recorded yet.

## Original software

- [Creation Workshop D7 1.0.0.54](https://archive.org/details/creation-workshop-d-7-1.0.0.54.7z)
- NovaMaker

## Related formats

- [Prusa SL1 sliced model](../p/prusa-sl1.md): another ZIP archive with pictures
- [Resin printer ZIP with G-code (ChiTuBox, Klipper)](../r/resin-printer-g-code-zip.md): the same idea from other makers

## Technical specification

**The pictures** are named after the job and have the number of the layer at the end, from 0. uv3dp expects four digits.

**The `.gcode` file** starts with the settings as comments, one per line:

`;(Pix per mm X = 19.324 px/mm )`

Among the names are `X Resolution`, `Y Resolution`, `Layer Thickness`, `Layer Time`, `Bottom Layers Time`, `Number of Bottom Layers`, `Blanking Layer Time`, `Lift Distance`, `Z Lift Feed Rate`, `Z Lift Retract Rate` and `Number of Slices`. Times are in milliseconds and speeds in mm per minute.

Then the commands follow. Special comments steer the pictures: `;<Slice> 12` shows the picture of layer 12, `;<Slice> Blank` makes the screen dark, and `;<Delay> 5500` waits that many milliseconds. `M106 S255` switches the light on and `M106 S0` off.

**`slice.conf`** has lines `key = value` such as `xres`, `yres`, `thickness`, `layers_num`, `layers_expo_ms`, `head_layers_num`, `head_layers_expo_ms`.

**`manifest.xml`** lists the models and the picture files. The **`.slicing`** file is XML too, with the element `SliceBuildConfig`: pixels per millimetre, sizes, times and the patterns from which the commands were made.

## Open questions and notes

The example line is in the form in which uv3dp and UVtools write it; the original programs were not looked at. The item of Creation Workshop on archive.org has the date 20 January 2015, but it was put there only in 2025, so the date is uncertain.

## Sources

- Date: no source
- [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md) and [uv3dp](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/README.md)
- [CWSFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/CWSFile.cs)
- [format.go](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/cws/format.go)
