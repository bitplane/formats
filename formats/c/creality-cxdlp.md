---
id: creality-cxdlp
name: "Creality CXDLP sliced model"
also_known_as: [".cxdlp", "CXSW3D"]
kinds: ["raster"]
extensions: ["cxdlp"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Creality"]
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
needs: ["date", "samples"]
---

# Creality CXDLP sliced model

The print files of resin 3D printers of the maker Creality. Each layer is a list of upright lines with a grey value, not a grid of pixels.

## How to recognise it

The file starts with 00 00 00 09 and a text of nine bytes that begins with `CXSW3D`, usually `CXSW3DV2` and a zero byte. In versions 2 and 3 a 16-bit version number, high byte first, comes next. In the first version there is none: the number of layers stands in its place.

## Versions and variants

| Version | Differences |
|---|---|
| 1 | no version number and no printer name; UVtools uses the made-up ending `v1.cxdlp` for it |
| 2 | version number, printer name, 64 empty bytes |
| 3 | as 2, with a block of further settings and another checksum |
| 4 | a different layout with its own page, [Creality CXDLPv4 sliced model](../c/creality-cxdlpv4.md) |

## What opens it

| Program | What it does |
|---|---|
| [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md) (C#) | reads and writes all versions |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CrealityCXDLPFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/CrealityCXDLPFile.cs): versions 2 and 3
- [CrealityCXDLPv1File.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/CrealityCXDLPv1File.cs): the first version

## Samples

None recorded yet.

## Original software

- [HALOT BOX](https://archive.org/details/crealitymirror-archive-halot-box), Creality's own program, many versions: for Windows from 3.5.0 (July 2022) to 4.4.0, for macOS to 4.6.1
- [Download page of the maker](https://www.creality.com/download), lists HALOT BOX

None of them was opened for this page.

## Related formats

- [Creality CXDLPv4 sliced model](../c/creality-cxdlpv4.md): the later version
- [Makerbase MDLP and GR1 sliced model](../m/makerbase-mdlp-gr1.md): built in the same way

## Technical specification

Numbers are stored high byte first.

1. **Header**: the mark; versions 2 and 3 have the version (16 bits) and the printer's name (32-bit length and text); then the number of layers, width and height in pixels, 16 bits each; versions 2 and 3 have 64 empty bytes more.
2. **Three previews**: 116 × 116, 290 × 290 and 290 × 290 pixels of 16 bits (5 red, 6 green, 5 blue). After each come the bytes 0D 0A.
3. **Settings**: width and height of the screen and layer height as texts, each with a 32-bit length in bytes and 16 bits per character. Then 16-bit numbers: exposure in tenths of a second, wait before exposure, bottom exposure in seconds, number of bottom layers, bottom lift height, bottom lift speed, lift height, lift speed, retract speed, bottom light power, light power. Speeds are whole millimetres per second.
4. **Areas**: one 32-bit number for each layer, then 0D 0A.
5. **More settings**, only in version 3: name of the slicing program, name of the resin, corrections for distortion and for the light that goes too deep or too wide, smoothing and blur; then 0D 0A.
6. **Layers**: for each the area again (32 bits), the number of lines (32 bits), the lines, then 0D 0A.
7. **End**: the mark again; in version 1 also a 32-bit number 7. Versions 2 and 3 close with a checksum of 32 bits.

**A line** takes six bytes. The first five are 40 bits, highest first: 13 bits first row, 13 bits last row (part of the line), 14 bits column. The sixth byte is the grey, 255 for full light. Everything not covered is dark.

**Checksum.** In version 2 all bytes before it are combined with XOR, and the result stands in the last of the four bytes. Version 3 has a CRC with the polynomial 0xEDB88320, which starts at 0 and is not turned over at the end.

## Open questions and notes

- A comment in the reader says that the printer refuses to print when the wait before exposure is 0.
- No second reader has been compared.

## Sources

- Date: no source
- [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md)
- [CrealityCXDLPFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/CrealityCXDLPFile.cs)
- [CrealityCXDLPv1File.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/CrealityCXDLPv1File.cs)
