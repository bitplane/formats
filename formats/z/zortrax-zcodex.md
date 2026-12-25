---
id: zortrax-zcodex
name: "Zortrax Inkspire sliced model (ZCodex)"
also_known_as: [".zcodex", "Z-SUITE ZCodex"]
kinds: ["raster"]
extensions: ["zcodex"]
mime_types: []
platforms: []
developers: ["Zortrax"]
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

# Zortrax Inkspire sliced model (ZCodex)

The print file of the resin 3D printer Zortrax Inkspire, written by the program Z-SUITE: a ZIP archive with one PNG picture per layer, three settings files and the printer commands.

## How to recognise it

A ZIP archive with the entries `ResinMetadata`, `UserSettingsData`, `ZCodeMetadata` and `ResinGCodeData`, all without an ending.

## Versions and variants

None known. The settings carry their own version, `ZCodexVersion`.

## What opens it

| Program | What it does |
|---|---|
| [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md) (C#) | reads and writes it |
| [uv3dp](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/README.md) (Go) | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ZCodexFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/ZCodexFile.cs) in UVtools
- [format.go](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/zcodex/format.go) in uv3dp

## Samples

None recorded yet.

## Original software

Z-SUITE

## Related formats

- [UnizMaker sliced model (ZCode)](../u/uniz-zcode.md): a different file with a similar name

## Technical specification

| Entry | Content |
|---|---|
| `ResinMetadata` | JSON: resin, layer thickness, print and layer times, number of layers, and a list of the layers with the used volume |
| `UserSettingsData` | JSON: the settings chosen in the program, among them exposure times, number of bottom layers, lift distance and speeds |
| `ZCodeMetadata` | JSON: versions, name and number of the printer, print time |
| `ResinGCodeData` | the printer commands as text |
| `ResinSlicesData/Slice00000.png` … | the pictures, with five digits |
| `Preview.png` | picture of the model |

**The commands** use special lines: `<Slice> 0` names the picture to show; `<Delay_blank>`, `<Delay_model>`, `<Delay_support_part>` and `<Delay_support_full>` wait for the time given in the settings. `M106 S255` switches the light on and `M106 S0` off.

A layer can have two pictures, one for the model and one for the supports. Then two `<Slice>` lines belong to it, and the supports get extra light. So the number of a picture isn't always the number of the layer: a reader has to follow the commands.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md) and [uv3dp](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/README.md)
- [ZCodexFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/ZCodexFile.cs)
- [format.go](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/zcodex/format.go)
