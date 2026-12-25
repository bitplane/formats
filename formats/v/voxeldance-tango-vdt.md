---
id: voxeldance-tango-vdt
name: "Voxeldance Tango sliced model (VDT)"
also_known_as: [".vdt"]
kinds: ["raster"]
extensions: ["vdt"]
mime_types: []
platforms: []
developers: ["Voxeldance"]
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
needs: ["date", "samples", "original software"]
---

# Voxeldance Tango sliced model (VDT)

The output of Voxeldance Tango, a slicing program for resin 3D printers: a ZIP archive with one PNG picture per layer and all settings in one JSON file.

## How to recognise it

A ZIP archive with `manifest.json`, in which `application_name`, `machine`, `resin`, `print` and `layers` appear.

## Versions and variants

The number `file_version` is 1 in what UVtools writes.

## What opens it

| Program | What it does |
|---|---|
| [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md) (C#) | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [VDTFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/VDTFile.cs) in UVtools

## Samples

None recorded yet.

## Original software

Voxeldance Tango

## Related formats

- [Voxeldance Additive ZIP](../v/voxeldance-additive-zip.md): another file by the same maker

## Technical specification

| Entry | Content |
|---|---|
| `manifest.json` | the settings |
| `0.png`, `1.png` … | the layers |
| `Preview_FLT.png`, `Preview_Top.png`, `Preview_Right.png`, `Preview_Left.png`, `Preview_Front.png` | pictures of the model from five sides; each also in a small size with `_48` added to the name |

Groups in the settings:

- `machine`: name, size of the screen in mm (`lcd_width`, `lcd_height`) and in pixels (`resolution_x`, `resolution_y`), mirroring
- `advanced_parameters`: smoothing, blur, light power, a correction for the width of the light
- `resin`: name, cost, density
- `print`: layer height, number of bottom layers, exposures, waits, lift and retract movements
- `print_statistics`: price, time, volume, weight
- `layers`: for each layer its height and its own times, movements and light power

## Open questions and notes

No second reader has been compared.

## Sources

- Date: no source
- [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md)
- [VDTFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/VDTFile.cs)
