---
id: voxeldance-additive-zip
name: "Voxeldance Additive ZIP"
also_known_as: ["VDA.ZIP"]
kinds: ["raster"]
extensions: ["zip"]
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

# Voxeldance Additive ZIP

A ZIP archive with layer pictures that the program Voxeldance Additive exports for resin 3D printers. An XML file lists the pictures and their heights.

## How to recognise it

A ZIP archive with PNG files and one `.xml` file whose outermost element is `root` with the parts `FileInfo`, `Slices`, `Machines` and `Layers`.

## Versions and variants

The writer in UVtools gives version 1.2 in `FileInfo`.

## What opens it

| Program | What it does |
|---|---|
| [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md) (C#) | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [VDAFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/VDAFile.cs) in UVtools

## Samples

None recorded yet.

## Original software

Voxeldance Additive

## Related formats

- [Voxeldance Tango sliced model (VDT)](../v/voxeldance-tango-vdt.md): another file by the same maker
- [Resin printer ZIP with G-code (ChiTuBox, Klipper)](../r/resin-printer-g-code-zip.md): other ZIP archives with layer pictures

## Technical specification

| Part of the XML file | Content |
|---|---|
| `FileInfo` | version, program and time of writing |
| `Slices` | `thickness`, `startHeight`, `endHeight`, `layersCount` |
| `Machines` | kind of file, number of pixels as a text like `1920*1080P`, size of a pixel as a text like `50um`, smoothing, length, width and height of the print space |
| `Layers` | for each layer `Index`, `zvalue` (the height) and `filename` |

The files that UVtools writes count from 1, with four digits.

## Open questions and notes

No second reader has been compared.

## Sources

- Date: no source
- [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md)
- [VDAFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/VDAFile.cs)
