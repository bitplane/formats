---
id: makerbase-mdlp-gr1
name: "Makerbase MDLP and GR1 sliced model"
also_known_as: ["MKS-DLP", "GR1 Workshop"]
kinds: ["raster"]
extensions: ["mdlp", "gr1"]
mime_types: []
platforms: []
developers: ["Makerbase"]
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

# Makerbase MDLP and GR1 sliced model

Print files for resin 3D printers with control boards of the maker Makerbase (`mdlp`), and the nearly identical file of the program GR1 Workshop (`gr1`). The layers are stored as upright lines, not as pixels.

## How to recognise it

The file starts with 00 00 00 07 and then the text `MKSDLP` with a zero byte. The same eleven bytes stand at the end.

## Versions and variants

`gr1` has seven more fields in the settings than `mdlp`, see below.

## What opens it

| Program | What it does |
|---|---|
| [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md) (C#) | reads and writes both |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MDLPFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/MDLPFile.cs) and [GR1File.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/GR1File.cs) in UVtools

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Creality CXDLP sliced model](../c/creality-cxdlp.md): the file of another maker, built in the same way

## Technical specification

Numbers are stored high byte first.

1. The mark, eleven bytes.
2. Two previews, 116 × 116 and 290 × 290 pixels, with 16 bits per pixel (5 red, 6 green, 5 blue). After each come the bytes 0D 0A.
3. Three 16-bit numbers: layers, width and height in pixels.
4. Three texts: width and height of the screen and the layer height, all in mm. Each has its length in bytes (32 bits) and characters of 16 bits.
5. Four 16-bit numbers: exposure, light-off time, bottom exposure, number of bottom layers. In `gr1` seven more follow: bottom lift height, bottom lift speed, lift height, lift speed, retract speed, bottom light power, light power.
6. The layers.
7. The mark again.

**A layer** has the number of lines (32 bits), then six bytes for each line, then 0D 0A. The six bytes are three 16-bit numbers: first row, last row (part of the line), column. Everything not covered by a line is dark. There are no shades of grey.

## Open questions and notes

- UVtools has the seven extra fields commented out for `mdlp`, so its author may first have expected them there too.
- No second reader has been compared.

## Sources

- Date: no source
- [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md)
- [MDLPFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/MDLPFile.cs)
- [GR1File.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/GR1File.cs)
