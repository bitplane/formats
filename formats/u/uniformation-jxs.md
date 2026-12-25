---
id: uniformation-jxs
name: "UniFormation GKone sliced model (JXS)"
also_known_as: [".jxs", "GKone Slicer"]
kinds: ["raster"]
extensions: ["jxs"]
mime_types: []
platforms: []
developers: ["UniFormation"]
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

# UniFormation GKone sliced model (JXS)

The print file of the resin 3D printer UniFormation GKone: a ZIP archive with one PNG picture per layer and two text files that say what the printer has to do.

## How to recognise it

A ZIP archive with the entries `config.ini` and `control.json`.

## Versions and variants

None known.

## What opens it

| Program | What it does |
|---|---|
| [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md) (C#) | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [JXSFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/JXSFile.cs) in UVtools

## Samples

None recorded yet.

## Original software

GKone Slicer

## Related formats

- [Prusa SL1 sliced model](../p/prusa-sl1.md): also a ZIP archive with `config.ini`
- [JPEG XS](../j/jpeg-xs.md): an unrelated format with the same ending

## Technical specification

| Entry | Content |
|---|---|
| `config.ini` | lines `key = value`: exposure of the first layers and the others in milliseconds, number of layers and of bottom layers, layer height, lift and retract movements, commands for start and end |
| `control.json` | the print as a list of steps, with the total time, number of layers and used resin |
| `00000.png`, `00001.png` … | the layers; the numbers have five digits |

Each step in `action_list` has a kind and a value:

| Kind | Value |
|---|---|
| `gcode` | a command for the motors or the light |
| `slice` | the picture to show, such as `{PWD}/00000.png`, or `<BLANK>` for a dark screen |
| `delay` | a time to wait |
| `layerno` | number of the layer that starts |

The screen has 4920 × 2880 pixels. UVtools reads PNG pictures of this printer as RGB with a third of the width: each colour part is one pixel of the screen, in the order red, green, blue.

## Open questions and notes

No second reader has been compared.

## Sources

- Date: no source
- [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md)
- [JXSFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/JXSFile.cs)
