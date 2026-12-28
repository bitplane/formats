---
id: creality-cxdlpv4
name: "Creality CXDLPv4 sliced model"
also_known_as: [".cxdlpv4", "CXDLP version 4"]
kinds: ["raster"]
extensions: ["cxdlpv4"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Creality"]
first_released: "<=2023"
date_basis: "sourced limit: the notes on version 4.1.0 of HALOT BOX, June 2023, which name the format"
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

# Creality CXDLPv4 sliced model

The fourth version of the print files for Creality's resin 3D printers. Only the first few bytes are taken over from the [older versions](../c/creality-cxdlp.md); the rest is built like the [CTB file](../c/chitubox-ctb-cbddlp.md) of Chitubox, with pixel rows instead of lines.

## How to recognise it

The bytes 00 00 00 09, a text of nine bytes beginning with `CXSW3D`, and then 00 04, the version.

## Versions and variants

The pictures have one of two codings: 7-bit grey as in CTB, or pairs of pixels with 3-bit grey. The second one is used for the printer Halot-X1, says the source of UVtools. Nothing in the file tells them apart; UVtools tries whether the data makes sense as pairs.

## What opens it

| Program | What it does |
|---|---|
| [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md) (C#) | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CrealityCXDLPv4File.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/CrealityCXDLPv4File.cs): the layout
- [PixelPairRleCodec.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/PixelPairRleCodec.cs): the coding with pixel pairs, well explained in comments

## Samples

None recorded yet.

## Original software

- [HALOT BOX](https://archive.org/details/crealitymirror-archive-halot-box), Creality's own program, many versions: for Windows from 3.5.0 (July 2022) to 4.4.0, for macOS to 4.6.1
- [Download page of the maker](https://www.creality.com/download), lists HALOT BOX

None of them was opened for this page.

## Related formats

- [Creality CXDLP sliced model](../c/creality-cxdlp.md): versions 1 to 3
- [Chitubox sliced model (CTB, CBDDLP)](../c/chitubox-ctb-cbddlp.md): the model for most blocks

## Technical specification

The mark, the version and the printer's name (32-bit length and text) are stored high byte first. Everything after them is stored low byte first:

- width and height in pixels, 16 bits each;
- size of the print space (x, y, z), height of the model, layer height, as 32-bit floats;
- number of bottom layers, position of the small preview, position of the layer table, number of layers, position of the large preview, print time, kind of projection;
- position and size of the print settings, level of smoothing, light power and bottom light power (16 bits each), key of the scrambling, position and size of the slicing settings.

The previews (120 × 120 and 300 × 300), the two blocks of settings and the layer table are close to those of the CTB file.

**Layers.** The table has 40 bytes for each. At the position it gives stand first eleven floats with the movements for this layer: lift height and speed, second lift height and speed, retract speed, second retract height and speed, waits before lift, after lift and after retract, light power. The picture data follows. Its size in the table includes these 44 bytes.

**Pixel pairs.** The width must be even. A byte with the highest bit set stands for two neighbouring pixels: the grey of the left one is in bits 0 to 2, that of the right one in bits 3 to 5, bit 6 is 0. Bytes without the highest bit that come after it are the digits of a count, 7 bits each, highest first; the pair then appears count + 1 times. A run never goes over the end of a row.

**Scrambling.** When the key is not 0, the data of a layer is mixed (XOR) with numbers made from the key and the layer's number, as in the CTB file but with other constants.

At the end of the file stand the mark and a checksum of 32 bits, high byte first, made as in version 3 of the older layout.

## Open questions and notes

No second reader has been compared.

## Sources

- Date: [notes on HALOT BOX 4.1.0](https://archive.org/download/crealitymirror-archive-halot-box/software/halot-box/windows/v4-1-0/metadata.json), June 2023
- [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md)
- [CrealityCXDLPv4File.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/CrealityCXDLPv4File.cs)
- [PixelPairRleCodec.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/PixelPairRleCodec.cs)
