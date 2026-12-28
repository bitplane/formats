---
id: nucore-bmq
name: "NuCore raw picture (BMQ)"
also_known_as: ["NuCore BMQ"]
kinds: ["raster"]
extensions: ["bmq"]
mime_types: []
platforms: []
developers: ["NuCore"]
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
needs: ["date", "samples", "original software", "platform"]
---

# NuCore raw picture (BMQ)

Raw pictures of camera sensors by NuCore. By the author of dcraw they were not used outside the company.

## How to recognise it

Two kinds are known. The first looks like a Windows bitmap: `BM` at the start, but with 16 bits for each point, and the number 2834 twice from byte 38 on, as 32-bit numbers. The second begins `BR`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Netpbm, `cameratopam`](https://github.com/jwilk-mirrors/netpbm/blob/43848b818209fec06cf6a556d4e27655bc9e58ac/converter/other/cameratopam/identify.c) | reads the pictures |
| dcraw | read them from 2003 to 2007 |

## Documentation

- [dcraw: history](https://www.dechifro.org/dcraw/RCS/dcraw.c,v): support came on 29 May 2003 and went on 29 April 2007
- Netpbm: [`identify.c`](https://github.com/jwilk-mirrors/netpbm/blob/43848b818209fec06cf6a556d4e27655bc9e58ac/converter/other/cameratopam/identify.c) and [`camera.c`](https://github.com/jwilk-mirrors/netpbm/blob/43848b818209fec06cf6a556d4e27655bc9e58ac/converter/other/cameratopam/camera.c), code from the older dcraw

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org gave nothing, and the web archive's lists of nucoretech.com and nucore.com show no program.

## Related formats

- [BMP](../b/bmp.md): the first kind copies its header
- [Re-Volt BMQ](../r/re-volt-mipmap.md): another format with the ending `.bmq`

## Technical specification

All numbers have the low byte first.

| Position | Content |
|---|---|
| 10 | where the picture begins; for the `BM` kind, 4096 is added |
| 18 | width |
| 22 | height |

Each point has 16 bits and one colour of the sensor's pattern. In pictures 2598 points wide the rows of the file belong to the upper and the lower half of the picture in turn. In the `BM` kind a width of 2597 stands for 2598, and there the 4096 is not added.

## Open questions and notes

- No program by NuCore was found.

## Sources

- Date: no source
- [dcraw: history](https://www.dechifro.org/dcraw/RCS/dcraw.c,v)
- Netpbm: [`identify.c`](https://github.com/jwilk-mirrors/netpbm/blob/43848b818209fec06cf6a556d4e27655bc9e58ac/converter/other/cameratopam/identify.c) and [`camera.c`](https://github.com/jwilk-mirrors/netpbm/blob/43848b818209fec06cf6a556d4e27655bc9e58ac/converter/other/cameratopam/camera.c)
