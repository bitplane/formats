---
id: silkys-rmsk
name: "Silky's mask (Rmsk)"
also_known_as: ["RMSK"]
kinds: ["raster"]
extensions: ["msk"]
mime_types: []
platforms: ["Windows"]
developers: ["Silky's"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# Silky's mask (Rmsk)

Masks with one byte a pixel from visual novels by the Japanese maker Silky's. The packing is the one of [elf's GPX](../e/elf-gpx.md).

## How to recognise it

Starts with `Rmsk`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the mask as a grey picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageMSK.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Silky/ImageMSK.cs): header and packing. A search of public code found only ports of this reader. The reader for GPX in libai5 has the same packing.

## Samples

None recorded yet.

## Original software

GARbro's [list of games](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/docs/supported.html) gives one game for this format, Shitai o Arau (死体を洗う). It was not found at archive.org, searched by its title. The web archive has nothing of silkys.co.jp but its file for robots.

## Related formats

- [elf AI5WIN GPX](../e/elf-gpx.md): the packing is described there
- [elf GPR (R15n, R15m)](../e/elf-gpr.md): the same header and packing, with colours
- [elf AI5WIN mask (MSK)](../e/elf-msk.md): other masks with the same ending

## Technical specification

Numbers are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `Rmsk` |
| 4 | 2 | place from the left |
| 6 | 2 | place from the top |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 1 | lowest bit 1: stored by columns |
| 13 | 1 | not known |
| 14 | | packed pixels |

The data is a stream of bits, read from the top bit of each byte. The first row is the top one. The bits for single pixels, copies and lengths are those described for [elf AI5WIN GPX](../e/elf-gpx.md).

## Open questions and notes

- GARbro shows the values as they are. In [elf GPR (R15n, R15m)](../e/elf-gpr.md) a mask has values from 0 to 32; whether that is so here isn't said.

## Sources

- Date: no source
- [GARbro, `ImageMSK.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Silky/ImageMSK.cs)
