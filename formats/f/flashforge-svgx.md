---
id: flashforge-svgx
name: "FlashForge SVGX sliced model"
also_known_as: [".svgx", "DLP-II"]
kinds: ["vector", "raster"]
extensions: ["svgx"]
mime_types: []
platforms: []
developers: ["FlashForge"]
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

# FlashForge SVGX sliced model

A print file for resin 3D printers of the maker FlashForge. Unlike most files of this kind it stores the layers as outlines: the main part is a single [SVG](../s/scalable-vector-graphics.md) document with one group per layer. Two small previews in BMP form are put before it.

## How to recognise it

The text `DLP-II 1.1` with a line feed at the start of the file, padded to 16 bytes.

## Versions and variants

UVtools notes that files of the programs FlashDLPrint and VoxelPrint don't give the number of pixels of the printer.

## What opens it

| Program | What it does |
|---|---|
| [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md) (C#) | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FlashForgeSVGXFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/FlashForgeSVGXFile.cs) in UVtools: header, previews and use of the SVG part

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Scalable Vector Graphics](../s/scalable-vector-graphics.md): the form of the main part
- [3D Systems SLC](../0-9/3d-systems-slc.md): an older file with outlines of layers

## Technical specification

Numbers are stored low byte first.

| Offset | Field |
|---|---|
| 0 | `DLP-II 1.1` and a line feed, 16 bytes in all |
| 16 | position of the first preview |
| 20 | position of the second preview |
| 24 | position of the SVG document |

**Previews** are BMP files with 24 bits per pixel and the lowest row first.

**The SVG document** has an element `printparams` with the settings: name of the printer and of the resin, layer height, volume, number of layers, light power, exposure times for the first layers and the others. After it come groups: `background`, and `layer-0`, `layer-1` and so on. A layer group holds one or more `path` elements. The coordinates are millimetres counted from the centre of the screen. Only straight pieces are used (`M`, `L`, `Z`), and overlapping outlines cut holes (`evenodd`). The area inside is what gets hardened. The group also gives the area and the length of the outlines.

## Open questions and notes

- No second reader has been compared.
- The header is called "DLP-II"; what the name stands for is not said.

## Sources

- Date: no source
- [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md)
- [FlashForgeSVGXFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/FlashForgeSVGXFile.cs)
