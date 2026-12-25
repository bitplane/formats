---
id: uvj-uv-resin-printer
name: "UVJ (vendor-neutral resin printer file)"
also_known_as: [".uvj"]
kinds: ["raster"]
extensions: ["uvj"]
mime_types: []
platforms: []
developers: ["Jason S. McMullan"]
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
needs: ["date", "samples"]
---

# UVJ (vendor-neutral resin printer file)

A ZIP archive with one PNG picture per layer and a settings file in JSON. It was made for the command line program uv3dp as a form for resin 3D prints that isn't tied to any maker of printers.

## How to recognise it

A ZIP archive with `config.json` and a folder `slice` with PNG files.

## Versions and variants

UVtools writes some more fields than the description has, for example a second lift and retract height and a group `Vendor` with its own data.

## What opens it

| Program | What it does |
|---|---|
| [uv3dp](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/README.md) (Go) | the program the format belongs to; reads and writes it |
| [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md) (C#) | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The description of the format](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/uvj/README.md) in uv3dp, with examples

## Samples

None recorded yet.

## Original software

[uv3dp](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/README.md)

## Related formats

- [Open SLA binary file (OSLA)](../o/open-sla-osla.md): another form with the same aim

## Technical specification

| Entry | Content |
|---|---|
| `config.json` | the settings |
| `slice/00000000.png` … | the layers from 0, with eight digits; grey with 8 bits |
| `preview/huge.png`, `preview/tiny.png` | pictures of the model, optional |

`config.json` has a group `Properties` and may have a list `Layers`.

- `Properties.Size`: `X` and `Y` in pixels, `Millimeter.X` and `Millimeter.Y`, `Layers`, `LayerHeight` in mm.
- `Properties.Exposure`: `LightOnTime` and `LightOffTime` in seconds, `LightPWM` from 1 to 255 (255 when missing), `LiftHeight` and `LiftSpeed`, `RetractHeight` and `RetractSpeed`; speeds in mm per minute.
- `Properties.Bottom`: `Count`, the number of bottom layers, and the same fields for them.
- `Layers`: empty, or one entry for every layer with its height `Z` and its own `Exposure`. The heights must rise.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Description in uv3dp](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/uvj/README.md)
- [UVJFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/UVJFile.cs) in UVtools
